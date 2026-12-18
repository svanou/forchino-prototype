import type { Metadata } from "next";
import { AccountOverview } from "./overview";

export const metadata: Metadata = { title: "Collector account" };

export default function Page() {
  return <AccountOverview />;
}
