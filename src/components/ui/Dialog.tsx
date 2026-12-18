"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useT } from "@/lib/i18n";

/** Accessible side sheet built on the native <dialog> element (focus trap + Esc for free). */
export function Sheet({
  open,
  onClose,
  title,
  children,
  side = "right",
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  side?: "right" | "bottom";
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useT();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const pos =
    side === "right"
      ? `ml-auto mr-0 h-dvh max-h-dvh w-full ${wide ? "max-w-2xl" : "max-w-lg"}`
      : "mb-0 mt-auto w-full max-w-none max-h-[85dvh]";
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={`${pos} m-0 bg-paper p-0 text-charcoal backdrop:bg-soft/40 backdrop:backdrop-blur-[2px] open:animate-[sheet_0.5s_cubic-bezier(0.22,1,0.36,1)]`}
      aria-label={title}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-6 py-4 md:px-8">
          <h2 className="display text-2xl">{title}</h2>
          <button onClick={onClose} className="-mr-2 p-2" aria-label={t("close")}>
            <X size={18} strokeWidth={1.25} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">{children}</div>
      </div>
      <style>{`@keyframes sheet{from{transform:${side === "right" ? "translateX(24px)" : "translateY(24px)"};opacity:0}to{transform:none;opacity:1}}`}</style>
    </dialog>
  );
}
