import type { Metadata } from "next";
import { Suspense } from "react";
import { LiveMonitor } from "./live-monitor";

export const metadata: Metadata = { title: "Live drop" };

export default function Page() {
  return (
    <Suspense fallback={<div className="p-8 text-[13px] text-muted">Connecting to live metrics…</div>}>
      <LiveMonitor />
    </Suspense>
  );
}
