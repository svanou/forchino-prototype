"use client";

import dynamic from "next/dynamic";

// Non-critical chrome loads after the page is interactive, keeping first load light on phones.
const Cursor = dynamic(() => import("@/components/luxe/Cursor").then((m) => m.Cursor), { ssr: false });
const PresentationPanel = dynamic(() => import("@/components/demo/PresentationPanel").then((m) => m.PresentationPanel), { ssr: false });
const AnalyticsDebug = dynamic(() => import("@/components/demo/AnalyticsDebug").then((m) => m.AnalyticsDebug), { ssr: false });

export function LazyGlobals() {
  return (
    <>
      <Cursor />
      <PresentationPanel />
      <AnalyticsDebug />
    </>
  );
}
