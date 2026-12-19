"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";

/** A short curtain with the signature, once per visit, on public pages only. */
export function Intro() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [lite, setLite] = useState(false);
  useEffect(() => {
    if (pathname.startsWith("/studio") || pathname.startsWith("/concept") || pathname.startsWith("/sylvain")) return;
    if (navigator.webdriver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("gf-intro")) return;
    sessionStorage.setItem("gf-intro", "1");
    const phone = window.matchMedia("(max-width: 767px), (hover: none)").matches;
    queueMicrotask(() => {
      setLite(phone);
      setShow(true);
    });
    const t = setTimeout(() => setShow(false), phone ? 1500 : 2100);
    return () => clearTimeout(t);
  }, [pathname]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-charcoal text-ivory"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="text-center">
            <motion.p
              className="display text-[clamp(2.6rem,7vw,5.5rem)] leading-none"
              initial={lite ? { opacity: 0, y: 18 } : { opacity: 0, letterSpacing: "0.3em", filter: "blur(8px)" }}
              animate={lite ? { opacity: 1, y: 0 } : { opacity: 1, letterSpacing: "0em", filter: "blur(0px)" }}
              transition={{ duration: lite ? 1 : 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              Guillermo Forchino
            </motion.p>
            <motion.div className="mx-auto mt-6 h-px w-[120px] origin-center bg-bronze" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }} />
            <motion.p className="mt-5 text-[12px] tracking-[0.3em] text-ivory/50 uppercase" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}>
              Paris · Rosario
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
