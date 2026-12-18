import type { Metadata } from "next";
import { ArtistView } from "./artist-view";

export const metadata: Metadata = { title: "The Artist", description: "Guillermo Forchino, Argentinian sculptor based in Paris since 1985." };

export default function Page() {
  return <ArtistView />;
}
