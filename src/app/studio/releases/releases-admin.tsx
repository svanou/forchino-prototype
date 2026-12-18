"use client";

import Link from "next/link";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import { Panel, StudioHeader } from "@/components/studio/StudioShell";
import { LaunchChecklist } from "@/components/studio/LaunchChecklist";
import { useMetrics } from "@/components/studio/useMetrics";
import { artworks, artworkBySlug } from "@/lib/data/artworks";
import { studioEdition } from "@/lib/data/catalogue";
import { eur, num } from "@/lib/studio-metrics";
import { ArtworkImage } from "@/components/art/ArtworkImage";
import { RELEASE_PATH } from "@/lib/demo";
import type { Release } from "@/lib/types";

const blank = (): Release => ({
  slug: "",
  title: "",
  artworkSlug: "nina",
  editionSize: 50,
  priceEUR: 1200,
  perCollectorLimit: 1,
  earlyAccess: true,
  announceAt: "2027-05-04T10:00",
  privateAt: "2027-06-01T17:00",
  publicAt: "2027-06-02T17:00",
  status: "draft",
  demo: true,
  dimensionsCm: [22, 12, 12],
  material: "Cast resin, hand-finished",
});

export function ReleasesAdmin() {
  const releases = useDemo((s) => s.releases);
  const upsert = useDemo((s) => s.upsertRelease);
  const m = useMetrics();
  const [draft, setDraft] = useState<Release | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const save = (status: Release["status"]) => {
    if (!draft) return;
    const errs: string[] = [];
    if (draft.title.trim().length < 3) errs.push("Give the release a title.");
    if (draft.editionSize < 1 || draft.editionSize > 1000) errs.push("Edition size must be between 1 and 1,000.");
    if (draft.priceEUR < 50) errs.push("Price must be at least €50.");
    if (draft.perCollectorLimit < 1 || draft.perCollectorLimit > draft.editionSize) errs.push("Purchase limit must be between 1 and the edition size.");
    if (!(draft.announceAt <= draft.privateAt && draft.privateAt <= draft.publicAt)) errs.push("Dates must run announcement → private access → public opening.");
    if (draft.earlyAccess === false && draft.privateAt !== draft.publicAt) errs.push("Without early access, private and public dates should match.");
    setErrors(errs);
    if (errs.length) return;
    const slug = draft.slug || draft.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    upsert({ ...draft, slug, status });
    setDraft(null);
  };

  const input = "w-full border border-line bg-paper px-2.5 py-1.5 text-[13px] focus:border-charcoal focus:outline-none";

  return (
    <>
      <StudioHeader title="Release management" sub="Create, schedule, preview, publish and monitor limited editions">
        <button className="bg-charcoal px-3 py-1.5 text-[12px] text-ivory" onClick={() => setDraft(blank())}>
          New release
        </button>
      </StudioHeader>
      <div className="grid grid-cols-1 gap-4 p-5 md:p-8 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <Panel title="Releases">
            <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-[12.5px]">
              <thead>
                <tr className="border-b border-line">
                  {["Release", "Edition", "Price", "Limit", "Public opening", "Status", ""].map((h) => (
                    <th key={h} className="py-1.5 pr-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {releases.map((r) => {
                  const live = r.slug === studioEdition.slug;
                  const status = live ? (m.available === 0 ? "sold-out" : m.state === "announcement" || m.state === "registration" ? "scheduled" : "live") : r.status;
                  return (
                    <tr key={r.slug} className="border-b border-line/60">
                      <td className="py-2 pr-3">
                        {r.title}
                        {!live && <span className="ml-1.5 text-[10px] text-bronze">session draft</span>}
                      </td>
                      <td className="num pr-3">{live ? `${m.units}/${r.editionSize}` : r.editionSize}</td>
                      <td className="num pr-3">{eur(r.priceEUR)}</td>
                      <td className="num pr-3">{r.perCollectorLimit}</td>
                      <td className="num pr-3">{r.publicAt.slice(0, 16).replace("T", " ")}</td>
                      <td className="pr-3">
                        <span className={`border px-1.5 py-px text-[11px] ${status === "live" ? "border-ok/40 text-ok" : status === "paused" ? "border-warn/40 text-warn" : "border-line text-muted"}`}>{status}</span>
                      </td>
                      <td className="whitespace-nowrap text-right">
                        {live ? (
                          <Link href={RELEASE_PATH} className="underline underline-offset-2">
                            View
                          </Link>
                        ) : (
                          <span className="space-x-3">
                            <button className="underline underline-offset-2" onClick={() => setDraft(r)}>
                              Edit
                            </button>
                            <button className="underline underline-offset-2" onClick={() => upsert({ ...r, status: r.status === "live" ? "paused" : "live" })}>
                              {r.status === "live" ? "Pause" : "Publish"}
                            </button>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
            <p className="mt-3 text-[11px] text-muted">Studio Edition No. 01 status follows the demo scenario. New releases are stored in this browser only; “Publish” simulates go-live without exposing a purchasable page.</p>
          </Panel>

          {draft && (
            <Panel title={draft.slug ? `Edit · ${draft.title}` : "New release"} action={<button className="text-[12px] text-muted" onClick={() => setDraft(null)}>Cancel</button>}>
              <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="sm:col-span-2">
                    <span className="text-[11px] text-muted">Title</span>
                    <input className={input} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="e.g. Nina — Studio Edition No. 02" />
                  </label>
                  <label>
                    <span className="text-[11px] text-muted">Artwork</span>
                    <select className={input} value={draft.artworkSlug} onChange={(e) => setDraft({ ...draft, artworkSlug: e.target.value })}>
                      {artworks.map((a) => (
                        <option key={a.slug} value={a.slug}>
                          {a.title}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    <span className="text-[11px] text-muted">Material</span>
                    <input className={input} value={draft.material} onChange={(e) => setDraft({ ...draft, material: e.target.value })} />
                  </label>
                  <label>
                    <span className="text-[11px] text-muted">Edition size (stock)</span>
                    <input type="number" className={input} value={draft.editionSize} onChange={(e) => setDraft({ ...draft, editionSize: +e.target.value })} />
                  </label>
                  <label>
                    <span className="text-[11px] text-muted">Price (EUR)</span>
                    <input type="number" className={input} value={draft.priceEUR} onChange={(e) => setDraft({ ...draft, priceEUR: +e.target.value })} />
                  </label>
                  <label>
                    <span className="text-[11px] text-muted">Purchase limit per collector</span>
                    <input type="number" className={input} value={draft.perCollectorLimit} onChange={(e) => setDraft({ ...draft, perCollectorLimit: +e.target.value })} />
                  </label>
                  <label className="flex items-end gap-2 pb-1.5 text-[13px]">
                    <input type="checkbox" className="accent-charcoal" checked={draft.earlyAccess} onChange={(e) => setDraft({ ...draft, earlyAccess: e.target.checked })} />
                    Early access for registered collectors
                  </label>
                  <label>
                    <span className="text-[11px] text-muted">Announcement</span>
                    <input type="datetime-local" className={input} value={draft.announceAt.slice(0, 16)} onChange={(e) => setDraft({ ...draft, announceAt: e.target.value })} />
                  </label>
                  <label>
                    <span className="text-[11px] text-muted">Private access</span>
                    <input type="datetime-local" className={input} value={draft.privateAt.slice(0, 16)} onChange={(e) => setDraft({ ...draft, privateAt: e.target.value })} disabled={!draft.earlyAccess} />
                  </label>
                  <label>
                    <span className="text-[11px] text-muted">Public opening</span>
                    <input type="datetime-local" className={input} value={draft.publicAt.slice(0, 16)} onChange={(e) => setDraft({ ...draft, publicAt: e.target.value, privateAt: draft.earlyAccess ? draft.privateAt : e.target.value })} />
                  </label>
                  {errors.length > 0 && (
                    <ul className="border-l-2 border-bad bg-bad/5 p-3 text-[12px] text-bad sm:col-span-2" role="alert">
                      {errors.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  )}
                  <div className="flex gap-2 sm:col-span-2">
                    <button className="border border-line bg-paper px-3 py-1.5 text-[12px]" onClick={() => save("draft")}>
                      Save draft
                    </button>
                    <button className="border border-line bg-paper px-3 py-1.5 text-[12px]" onClick={() => save("scheduled")}>
                      Schedule
                    </button>
                    <button className="bg-charcoal px-3 py-1.5 text-[12px] text-ivory" onClick={() => save("live")}>
                      Publish (simulated)
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] text-muted">Preview</p>
                  <div className="mt-2 border border-line bg-ivory p-3">
                    <ArtworkImage plate={artworkBySlug(draft.artworkSlug)!.plate} title={draft.title || "Preview"} ratio="4/5" label={false} />
                    <p className="display mt-3 text-[1.35rem] leading-tight">{draft.title || "Untitled release"}</p>
                    <p className="mt-1 text-[12px] text-muted">
                      {draft.material} · {num(draft.editionSize)} pieces · limit {draft.perCollectorLimit}
                    </p>
                    <p className="mt-2 text-[13px]">{eur(draft.priceEUR)}</p>
                    <p className="mt-2 text-[11px] text-muted">Projected revenue at sell-out: {eur(draft.priceEUR * draft.editionSize)}</p>
                  </div>
                </div>
              </div>
            </Panel>
          )}

          <Panel title="Live stock & transactions · Studio Edition No. 01">
            <div className="grid grid-cols-2 gap-4 text-[13px] sm:grid-cols-4">
              {[
                ["Sold", m.units],
                ["Available", m.available],
                ["Payment attempts", m.attempts],
                ["Failed", m.failedPayments],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[11px] text-muted">{k}</p>
                  <p className="num text-[1.4rem]">{v}</p>
                </div>
              ))}
            </div>
            <ul className="mt-4 divide-y divide-line border-t border-line text-[12px]">
              {m.orders.slice(0, 6).map((o) => (
                <li key={o.id} className="flex justify-between py-1.5">
                  <span className="num">{o.id}</span>
                  <span>{o.collectorName}</span>
                  <span className={o.payment === "failed" ? "text-bad" : "text-ok"}>{o.payment}</span>
                  <span className="num">{o.editionNumber ? `#${o.editionNumber}` : "—"}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
        <Panel title="Launch readiness checklist">
          <LaunchChecklist compact />
        </Panel>
      </div>
    </>
  );
}
