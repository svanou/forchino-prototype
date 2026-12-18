"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useDemo } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { CurrencySelect, LangSwitch } from "./Prefs";

export function Nav() {
  const { t } = useT();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const count = useDemo((s) => s.cart.reduce((a, l) => a + l.qty, 0));
  const onHero = pathname === "/" || pathname.startsWith("/releases/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  if (pathname.startsWith("/studio") || pathname.startsWith("/concept") || pathname.startsWith("/art-and-co")) return null;

  const links = [
    { href: "/artist", label: t("nav.artist") },
    { href: "/works", label: t("nav.works") },
    { href: "/exhibitions", label: t("nav.exhibitions") },
    { href: "/collect", label: t("nav.collect") },
    { href: "/private-client", label: t("nav.private") },
  ];
  const solid = scrolled || !onHero;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid ? "border-b border-line/80 bg-ivory/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav className="wrap flex h-16 items-center justify-between gap-6 md:h-[4.5rem]" aria-label="Main">
          <Link href="/" className="display shrink-0 text-[1.35rem] leading-none md:text-[1.6rem]">
            Guillermo Forchino
          </Link>
          <ul className="hidden items-center gap-9 text-[14px] lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-reveal" aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5 text-[14px]">
            <LangSwitch className="hidden md:flex" />
            <Link href="/account" className="link-reveal hidden md:inline" aria-current={pathname.startsWith("/account") ? "page" : undefined}>
              {t("nav.account")}
            </Link>
            <Link href="/cart" className="link-reveal tabular-nums" aria-label={`${t("nav.bag")} (${count})`}>
              {t("nav.bag")} <span className="text-muted">({count})</span>
            </Link>
            <button className="lg:hidden" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu">
              {t("nav.menu")}
            </button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-ivory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="wrap flex h-16 items-center justify-between">
              <span className="display text-[1.35rem]">Guillermo Forchino</span>
              <button onClick={() => setOpen(false)} className="text-[14px]">
                {t("nav.close")}
              </button>
            </div>
            <ul className="wrap mt-8 flex flex-col gap-1">
              {[...links, { href: "/stories", label: t("nav.stories") }, { href: "/releases", label: t("nav.releases") }, { href: "/account", label: t("nav.account") }].map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i + 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <Link href={l.href} className="display block border-b border-line py-3 text-[2.4rem]">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="wrap mt-auto flex items-center justify-between pb-10 text-[14px]">
              <LangSwitch />
              <CurrencySelect />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
