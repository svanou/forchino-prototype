import type { Metadata } from "next";
import { PrivateClientView } from "./private-client-view";

export const metadata: Metadata = {
  title: "Private client",
  description: "Private viewings, a personal advisor, the Cercle Forchino and white-glove services. Service concepts for this prototype.",
};

export default function Page() {
  return <PrivateClientView />;
}
