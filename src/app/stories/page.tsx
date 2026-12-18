import type { Metadata } from "next";
import { StoriesView } from "./stories-view";

export const metadata: Metadata = { title: "Stories", description: "Editorial stories from the studio." };

export default function Page() {
  return <StoriesView />;
}
