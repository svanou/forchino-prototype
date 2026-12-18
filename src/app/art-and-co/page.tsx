import type { Metadata } from "next";
import { ArtAndCoView } from "./art-and-co-view";

export const metadata: Metadata = {
  title: "Powered by Art&Co",
  description: "Art&Co, the art division of The Honourable Merchants Group: what it does, its vision, its founder and the artists on the platform. Independent concept page.",
};

export default function Page() {
  return <ArtAndCoView />;
}
