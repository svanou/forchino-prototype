import type { Metadata } from "next";
import { Suspense } from "react";
import { Archive } from "./archive";

export const metadata: Metadata = {
  title: "Works — the archive",
  description: "A digital archive of sculptures by Guillermo Forchino across five series. Independent prototype.",
};

export default function Page() {
  return (
    <Suspense fallback={<div className="wrap min-h-screen pt-40" aria-busy="true" />}>
      <Archive />
    </Suspense>
  );
}
