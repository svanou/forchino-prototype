import type { Metadata } from "next";
import { CertificatesView } from "./certificates-view";

export const metadata: Metadata = { title: "Certificates (demonstration)" };

export default function Page() {
  return <CertificatesView />;
}
