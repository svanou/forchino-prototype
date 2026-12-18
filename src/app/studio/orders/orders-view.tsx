"use client";

import { useMemo, useState } from "react";
import { useMetrics } from "@/components/studio/useMetrics";
import { StudioHeader } from "@/components/studio/StudioShell";
import { useDemo } from "@/lib/store";
import { eur } from "@/lib/studio-metrics";
import type { FulfilmentStatus, Order, PaymentStatus } from "@/lib/types";
import { Sheet } from "@/components/ui/Dialog";

const FUL: FulfilmentStatus[] = ["unfulfilled", "in-production", "packed", "shipped", "delivered"];
const shipLabel = (f: FulfilmentStatus) => (f === "shipped" ? "In transit" : f === "delivered" ? "Delivered" : "Not shipped");

function Badge({ v }: { v: string }) {
  const tone =
    v === "paid" || v === "delivered" ? "text-ok border-ok/30 bg-ok/5" : v === "failed" ? "text-bad border-bad/30 bg-bad/5" : v === "refunded" ? "text-muted border-line" : v === "shipped" ? "text-charcoal border-charcoal/30" : "text-warn border-warn/30 bg-warn/5";
  return <span className={`inline-block border px-1.5 py-px text-[11px] ${tone}`}>{v}</span>;
}

export function OrdersView() {
  const m = useMetrics();
  const setStatus = useDemo((s) => s.setOrderStatus);
  const [q, setQ] = useState("");
  const [pay, setPay] = useState("");
  const [ful, setFul] = useState("");
  const [open, setOpen] = useState<Order | null>(null);
  const rows = useMemo(() => {
    const n = q.trim().toLowerCase();
    return m.orders.filter((o) => (!pay || o.payment === pay) && (!ful || o.fulfilment === ful) && (!n || [o.id, o.collectorName, o.country, String(o.editionNumber ?? "")].join(" ").toLowerCase().includes(n)));
  }, [m.orders, q, pay, ful]);
  const current = open ? m.orders.find((o) => o.id === open.id) ?? open : null;

  return (
    <>
      <StudioHeader title="Orders" sub={`${m.orders.length} orders · ${m.units} paid · ${m.failedPayments} failed · ${m.pendingFulfilment} pending fulfilment`}>
        <button
          className="border border-line bg-paper px-2.5 py-1 text-[12px] hover:border-charcoal"
          onClick={() => m.orders.filter((o) => o.payment === "paid" && o.fulfilment === "unfulfilled").forEach((o) => setStatus(o.id, { fulfilment: "in-production" }))}
        >
          Send all unfulfilled to production
        </button>
      </StudioHeader>
      <div className="p-5 md:p-8">
        <div className="panel flex flex-wrap items-center gap-3 p-3">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search order, collector, country, edition no." className="min-w-0 flex-1 border border-line bg-paper px-2.5 py-1.5 text-[13px] focus:border-charcoal focus:outline-none" aria-label="Search orders" />
          <select value={pay} onChange={(e) => setPay(e.target.value)} className="border border-line bg-paper px-2 py-1.5 text-[13px]" aria-label="Payment status">
            <option value="">All payments</option>
            {["paid", "failed", "refunded"].map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <select value={ful} onChange={(e) => setFul(e.target.value)} className="border border-line bg-paper px-2 py-1.5 text-[13px]" aria-label="Fulfilment status">
            <option value="">All fulfilment</option>
            {FUL.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <span className="text-[12px] text-muted">{rows.length} shown</span>
        </div>
        <div className="panel mt-3 overflow-x-auto">
          <table className="w-full min-w-[820px] text-[12.5px]">
            <thead>
              <tr className="border-b border-line">
                {["Order", "Collector", "Country", "Edition no.", "Payment", "Fulfilment", "Shipping", "Value", "Date"].map((h) => (
                  <th key={h} className="px-3 py-2">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 120).map((o) => (
                <tr key={o.id} className="cursor-pointer border-b border-line/60 hover:bg-ivory" onClick={() => setOpen(o)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setOpen(o)}>
                  <td className="num px-3 py-2">
                    {o.id}
                    {o.source === "session" && <span className="ml-1.5 text-[10px] text-bronze">session</span>}
                  </td>
                  <td className="px-3">{o.collectorName}</td>
                  <td className="px-3">{o.country}</td>
                  <td className="num px-3">{o.editionNumber ? `${o.editionNumber}/100` : "-"}</td>
                  <td className="px-3">
                    <Badge v={o.payment} />
                  </td>
                  <td className="px-3">{o.payment === "paid" ? <Badge v={o.fulfilment} /> : "-"}</td>
                  <td className="px-3 text-muted">{o.payment === "paid" ? shipLabel(o.fulfilment) : "-"}</td>
                  <td className="num px-3">{eur(o.totalEUR)}</td>
                  <td className="num px-3 text-muted">{o.createdAt.slice(0, 16).replace("T", " ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <p className="p-8 text-center text-[13px] text-muted">No orders match. In the announcement and registration scenarios no orders exist yet.</p>}
        </div>
      </div>

      <Sheet open={!!current} onClose={() => setOpen(null)} title={current?.id ?? ""}>
        {current && (
          <div className="studio -mx-6 -my-6 space-y-6 bg-paper px-6 py-6 text-[13px] md:-mx-8 md:px-8">
            <dl className="grid grid-cols-2 gap-3">
              {[
                ["Collector", current.collectorName],
                ["Country", current.country],
                ["Edition number", current.editionNumber ? `${current.editionNumber} / 100` : "-"],
                ["Created", current.createdAt.replace("T", " ").slice(0, 19)],
                ["Subtotal", eur(current.subtotalEUR)],
                ["Shipping", eur(current.shippingEUR)],
                ["Tax (est.)", eur(current.taxEUR)],
                ["Total", eur(current.totalEUR)],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line pt-1.5">
                  <dt className="text-[11px] text-muted">{k}</dt>
                  <dd className="num">{v}</dd>
                </div>
              ))}
            </dl>
            {current.payment !== "failed" ? (
              <>
                <div>
                  <p className="text-[11px] text-muted">Fulfilment</p>
                  <div className="mt-2 grid grid-cols-5 gap-1">
                    {FUL.map((f, i) => (
                      <button
                        key={f}
                        onClick={() => setStatus(current.id, { fulfilment: f })}
                        className={`border px-1 py-1.5 text-[11px] ${FUL.indexOf(current.fulfilment) >= i ? "border-charcoal bg-charcoal text-ivory" : "border-line hover:border-charcoal"}`}
                      >
                        {f.replace("-", " ")}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] text-muted">Payment</p>
                  <div className="mt-2 flex gap-2">
                    {(["paid", "refunded"] as PaymentStatus[]).map((p) => (
                      <button key={p} onClick={() => setStatus(current.id, { payment: p })} className={`border px-3 py-1.5 text-[12px] ${current.payment === p ? "border-charcoal bg-charcoal text-ivory" : "border-line"}`}>
                        {p === "refunded" ? "Simulate refund" : "Paid"}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] text-muted">A refund returns the piece to stock in every dashboard figure. In production, this would call the payment provider and require approval.</p>
                </div>
              </>
            ) : (
              <p className="border-l-2 border-bad bg-bad/5 p-3">Payment declined by the issuer. No charge was made and the reservation was released. The collector can retry while stock remains.</p>
            )}
            <div>
              <p className="text-[11px] text-muted">Timeline (simulated)</p>
              <ol className="mt-2 space-y-1.5">
                <li>Reservation created · held 10:00</li>
                <li>{current.payment === "failed" ? "Payment declined" : "Payment authorised and captured"}</li>
                {current.payment !== "failed" && <li>Certificate registered · edition number assigned</li>}
                {FUL.indexOf(current.fulfilment) >= 1 && <li>Sent to production, Paris studio</li>}
                {FUL.indexOf(current.fulfilment) >= 3 && <li>Shipped · insured courier</li>}
                {current.fulfilment === "delivered" && <li>Delivered</li>}
              </ol>
            </div>
          </div>
        )}
      </Sheet>
    </>
  );
}
