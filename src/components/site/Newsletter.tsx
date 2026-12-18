"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n";
import { useDemo } from "@/lib/store";
import { track } from "@/lib/analytics";

export function Newsletter() {
  const { t, lang } = useT();
  const subscribed = useDemo((s) => s.newsletter);
  const set = useDemo((s) => s.set);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError(lang === "fr" ? "Merci d’indiquer une adresse e-mail valide." : "Please enter a valid email address.");
      return;
    }
    setError(null);
    set({ newsletter: true });
    track("register_interest", { list: "studio_letter" });
  };
  return subscribed ? (
    <p className="lede text-charcoal" role="status">
      {t("home.letter.done")}
    </p>
  ) : (
    <form onSubmit={submit} noValidate className="flex max-w-xl flex-col gap-4 sm:flex-row sm:items-end">
      <label className="flex-1">
        <span className="label">{t("email")}</span>
        <input
          type="email"
          className="field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "nl-err" : undefined}
          autoComplete="email"
          placeholder="name@example.com"
        />
      </label>
      <button className="btn btn-primary">{t("home.letter.cta")}</button>
      {error && (
        <p id="nl-err" className="text-[13px] text-bad sm:absolute sm:mt-24">
          {error}
        </p>
      )}
    </form>
  );
}
