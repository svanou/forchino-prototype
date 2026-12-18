import type { Metadata } from "next";
import { StudioShell } from "@/components/studio/StudioShell";

export const metadata: Metadata = { title: { default: "Studio", template: "%s · Studio" }, robots: { index: false } };

export default function Layout({ children }: LayoutProps<"/studio">) {
  return <StudioShell>{children}</StudioShell>;
}
