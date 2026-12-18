import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/site/Providers";
import { SmoothScroll } from "@/components/luxe/SmoothScroll";
import { Intro } from "@/components/luxe/Intro";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { LazyGlobals } from "@/components/site/LazyGlobals";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Guillermo Forchino, The extraordinary art of being human",
    template: "%s · Guillermo Forchino",
  },
  description:
    "An independent concept exploration of a direct-to-collector digital home for the sculptor Guillermo Forchino. Not affiliated with the artist.",
  robots: { index: false, follow: false },
  openGraph: { type: "website", siteName: "Guillermo Forchino, prototype" },
};

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://cdn.prod.website-files.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://cdn.prod.website-files.com" />
      </head>
      <body className="min-h-dvh">
        <Providers>
          <SmoothScroll />
          <Intro />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <LazyGlobals />
        </Providers>
      </body>
    </html>
  );
}
