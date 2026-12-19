"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useDemo } from "@/lib/store";
import { useT } from "@/lib/i18n";
import { CurrencySelect, LangSwitch } from "./Prefs";
import { photos } from "@/lib/data/photos";

export function Nav() {
  const { t } = useT();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const count = useDemo((s) => s.cart.reduce((a, l) => a + l.qty, 0));
  const onHero = pathname === "/" || pathname.startsWith("/releases/");

  useEffect(() => {
    let last = window.scrollY;
    let max = document.documentElement.scrollHeight - window.innerHeight;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 40);
      // Quiet header: steps aside while reading down, returns on the way up.
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 320);
        last = y;
      }
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onResize = () => {
      max = document.documentElement.scrollHeight - window.innerHeight;
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  if (pathname.startsWith("/studio") || pathname.startsWith("/concept") || pathname.startsWith("/art-and-co") || pathname.startsWith("/sylvain")) return null;

  const links = [
    { href: "/artist", label: t("nav.artist") },
    { href: "/works", label: t("nav.works") },
    { href: "/exhibitions", label: t("nav.exhibitions") },
    { href: "/collect", label: t("nav.collect") },
    { href: "/private-client", label: t("nav.private") },
  ];
  const solid = scrolled || !onHero;
  const menuLinks = [
    { href: "/artist", label: t("nav.artist"), photo: photos.portrait },
    { href: "/works", label: t("nav.works"), photo: photos.archive },
    { href: "/stories", label: t("nav.stories"), photo: photos.studio },
    { href: "/exhibitions", label: t("nav.exhibitions"), photo: photos.gallery },
    { href: "/collect", label: t("nav.collect"), photo: photos.golfer },
    { href: "/releases", label: t("nav.releases"), photo: photos.golferAlt },
    { href: "/private-client", label: t("nav.private"), photo: photos.galleryWalk },
    { href: "/account", label: t("nav.account"), photo: photos.benchFigures },
  ];

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          solid ? "border-b border-line/80 bg-ivory/[0.97] md:bg-ivory/85 md:backdrop-blur-md" : "border-b border-transparent"
        } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <span aria-hidden className="absolute bottom-[-1px] left-0 h-px origin-left bg-[#bf8f3a]" ref={bar} style={{ width: "100%", transform: "scaleX(0)" }} />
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
            <button className="group flex items-center gap-2" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu">
              <span className="flex flex-col gap-[5px]" aria-hidden>
                <span className="block h-px w-5 bg-current transition-all group-hover:w-3" />
                <span className="block h-px w-5 bg-current" />
              </span>
              <span className="lg:sr-only">{t("nav.menu")}</span>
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
            className="fixed inset-0 z-[60] flex flex-col bg-charcoal text-ivory"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <div className="wrap flex h-16 items-center justify-between md:h-[4.5rem]">
              <Link href="/" className="display text-[1.35rem] md:text-[1.6rem]">Guillermo Forchino</Link>
              <button onClick={() => setOpen(false)} className="text-[14px]">
                {t("nav.close")}
              </button>
            </div>
            <div className="wrap grid flex-1 gap-10 overflow-y-auto pb-6 lg:grid-cols-12">
              <ul className="mt-6 flex flex-col lg:col-span-7">
                {menuLinks.map((m, i) => (
                  <motion.li
                    key={m.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + 0.05 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                  >
                    <Link href={m.href} className="group flex items-baseline gap-5 border-b border-ivory/10 py-2.5 md:py-3">
                      <span className="w-6 text-[12px] tabular-nums text-ivory/40">0{i + 1}</span>
                      <span className={`display text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.05] transition-[color,transform] duration-500 group-hover:translate-x-3 ${hover === i ? "text-ivory" : "text-ivory/55"}`}>
                        {m.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="relative hidden overflow-hidden lg:col-span-4 lg:col-start-9 lg:mt-6 lg:block">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={menuLinks[hover].photo}
                    src={menuLinks[hover].photo}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <span className="absolute bottom-2 left-2 bg-charcoal/60 px-1.5 py-0.5 text-[10px] text-ivory/70">© Guillermo Forchino · forchino.com</span>
              </div>
            </div>
            <div className="wrap flex items-center justify-between border-t border-ivory/10 py-6 text-[14px]">
              <LangSwitch />
              <Link href="/private-client#viewing" className="hidden text-ivory/70 hover:text-ivory md:inline">{t("nav.private")}</Link>
              <CurrencySelect />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
