"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useMedia } from "@/lib/hooks/useMedia";

/**
 * Page transition: an ivory veil lifts with a gold hairline, then the page settles in.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const path = usePathname();
  const navy = path.startsWith("/art-and-co") || path.startsWith("/sylvain");
  const phone = useMedia("(max-width: 767px)");
  const ease = [0.76, 0, 0.24, 1] as const;
  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden
          className={`pointer-events-none fixed inset-0 z-[80] origin-top ${navy ? "bg-[#0F1B2D]" : "bg-ivory"}`}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: phone ? 0.6 : 0.9, ease, delay: 0.05 }}
        >
          <motion.span
            className="absolute inset-x-0 bottom-0 block h-px origin-left bg-[#bf8f3a]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: phone ? 0.35 : 0.5, ease }}
          />
        </motion.div>
      )}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: phone ? 0.6 : 1, delay: phone ? 0.1 : 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
