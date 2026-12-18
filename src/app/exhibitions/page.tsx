import type { Metadata } from "next";
import { ExhibitionsView } from "./exhibitions-view";

export const metadata: Metadata = { title: "Exhibitions", description: "Exhibitions and milestones, from 1985 to the 2026 Paris retrospective." };

export default function Page() {
  return <ExhibitionsView />;
}
