import type { Metadata } from "next";
import { ConfirmationView } from "./confirmation-view";

export const metadata: Metadata = { title: "Welcome to the collection" };

export default function Page() {
  return <ConfirmationView />;
}
