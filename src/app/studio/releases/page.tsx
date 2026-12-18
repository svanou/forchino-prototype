import type { Metadata } from "next";
import { ReleasesAdmin } from "./releases-admin";

export const metadata: Metadata = { title: "Releases" };

export default function Page() {
  return <ReleasesAdmin />;
}
