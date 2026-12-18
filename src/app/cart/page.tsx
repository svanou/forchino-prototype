import type { Metadata } from "next";
import { CartView } from "./cart-view";

export const metadata: Metadata = { title: "Bag" };

export default function Page() {
  return <CartView />;
}
