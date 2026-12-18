"use client";

import { useEffect, useState } from "react";
import { Pause, Volume2 } from "lucide-react";
import { useT } from "@/lib/i18n";

/** Reads the editorial text aloud with the browser's own voice. Nothing leaves the device. */
export function Listen({ text, className = "" }: { text: string; className?: string }) {
  const { l, lang } = useT();
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    queueMicrotask(() => setSupported("speechSynthesis" in window));
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);
  if (!supported) return null;
  const toggle = () => {
    const s = window.speechSynthesis;
    if (speaking) {
      s.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "fr" ? "fr-FR" : "en-GB";
    u.rate = 0.92;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    s.cancel();
    s.speak(u);
    setSpeaking(true);
  };
  return (
    <button onClick={toggle} className={`inline-flex items-center gap-2 text-[13px] ${className}`} aria-pressed={speaking}>
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-current/30">
        {speaking ? <Pause size={13} strokeWidth={1.5} /> : <Volume2 size={13} strokeWidth={1.5} />}
      </span>
      {speaking ? l({ en: "Pause", fr: "Pause" }) : l({ en: "Listen", fr: "Écouter" })}
      {speaking && (
        <span className="flex h-3 items-end gap-[2px]" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="w-[2px] animate-[eq_0.9s_ease-in-out_infinite] bg-current" style={{ animationDelay: `${i * 0.15}s`, height: "100%" }} />
          ))}
        </span>
      )}
    </button>
  );
}
