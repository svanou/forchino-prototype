"use client";

import { useMemo } from "react";
import { useDemo } from "@/lib/store";
import { computeMetrics } from "@/lib/studio-metrics";

export function useMetrics() {
  const releaseState = useDemo((s) => s.releaseState);
  const sessionOrders = useDemo((s) => s.sessionOrders);
  const orderOverrides = useDemo((s) => s.orderOverrides);
  const enquiries = useDemo((s) => s.enquiries);
  return useMemo(() => computeMetrics({ releaseState, sessionOrders, orderOverrides, enquiries }), [releaseState, sessionOrders, orderOverrides, enquiries]);
}
