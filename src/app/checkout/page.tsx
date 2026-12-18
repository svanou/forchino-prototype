import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutView } from "./checkout-view";

export const metadata: Metadata = { title: "Checkout (simulated)" };

export default function Page() {
  return (
    <Suspense fallback={<div className="wrap min-h-screen pt-40" aria-busy="true" />}>
      <CheckoutView />
    </Suspense>
  );
}
