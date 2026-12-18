"use client";

import { useEffect } from "react";
import { useDemo } from "@/lib/store";
import { onTrack } from "@/lib/analytics";
import { sweepExpired } from "@/lib/commerce/mock-adapter";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useDemo.persist.rehydrate();
    const off = onTrack((e) => useDemo.getState().pushEvent(e));
    const timer = setInterval(() => sweepExpired(), 5000);
    return () => {
      off();
      clearInterval(timer);
    };
  }, []);
  const lang = useDemo((s) => s.lang);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <>{children}</>;
}
