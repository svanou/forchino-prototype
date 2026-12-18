import type { Metadata } from "next";
import { ReleasesView } from "./releases-view";

export const metadata: Metadata = { title: "Releases", description: "Upcoming and past limited edition releases." };

export default function Page() {
  return <ReleasesView />;
}
