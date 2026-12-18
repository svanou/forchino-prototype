import type { Metadata } from "next";
import { CollectView } from "./collect-view";

export const metadata: Metadata = { title: "Collect", description: "Available works, limited editions and collectible objects." };

export default function Page() {
  return <CollectView />;
}
