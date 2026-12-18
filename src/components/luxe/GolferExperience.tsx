"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n";
import { golferBronze, golferViews } from "@/lib/data/photos";
import { Turntable } from "./Turntable";
import { RoomView } from "./RoomView";

const VERSIONS = {
  bronze: {
    id: "bronze",
    label: { en: "Bronze, 38 cm", fr: "Bronze, 38 cm" },
    heightCm: 38,
    views: [golferBronze],
    note: { en: "Bronze, 2026: photograph and dimensions from forchino.com.", fr: "Bronze, 2026 : photographie et dimensions de forchino.com." },
  },
  edition: {
    id: "edition",
    label: { en: "Studio Edition, 24 cm (fictional)", fr: "Studio Edition, 24 cm (fictive)" },
    heightCm: 24,
    views: golferViews,
    note: { en: "The Studio Edition is fictional; its views use the six published photographs of the painted version (2024).", fr: "La Studio Edition est fictive ; ses vues reprennent les six photographies publiées de la version peinte (2024)." },
  },
};

/** 360° view and in-room placement for The Golfer. */
export function GolferExperience({ first = "bronze", id = "experience" }: { first?: "bronze" | "edition"; id?: string }) {
  const { l } = useT();
  const [tab, setTab] = useState<"360" | "room">("360");
  const versions = first === "bronze" ? [VERSIONS.bronze, VERSIONS.edition] : [VERSIONS.edition, VERSIONS.bronze];
  return (
    <section id={id} className="scroll-mt-24" aria-labelledby={`${id}-t`}>
      <div className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-4">
        <div>
          <p className="eyebrow">{l({ en: "Examine and place", fr: "Examiner et placer" })}</p>
          <h2 id={`${id}-t`} className="display mt-2 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.95]">
            {tab === "360" ? l({ en: "Turn it in your hands.", fr: "La tourner entre vos mains." }) : l({ en: "See it at home.", fr: "La voir chez vous." })}
          </h2>
        </div>
        <div className="flex border border-charcoal text-[13px]" role="tablist">
          {([
            ["360", l({ en: "360° view", fr: "Vue 360°" })],
            ["room", l({ en: "In your room", fr: "Dans votre pièce" })],
          ] as const).map(([k, lab]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`px-4 py-2 transition-colors ${tab === k ? "bg-charcoal text-ivory" : ""}`}>
              {lab}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8">
        {tab === "360" ? (
          <>
            <Turntable views={golferViews} title="The Golfer" />
            <p className="caption mt-4">
              {l({
                en: "Built from the six studio photographs published on forchino.com (painted version, 2024), cross-faded as you turn. It is not a photogrammetric model: that needs 40 to 150 overlapping shots, or a scan, made at the atelier.",
                fr: "Construite à partir des six photographies d’atelier publiées sur forchino.com (version peinte, 2024), fondues entre elles quand vous tournez. Ce n’est pas un modèle photogrammétrique : il faudrait 40 à 150 prises qui se chevauchent, ou un scan, réalisés à l’atelier.",
              })}
            </p>
          </>
        ) : (
          <RoomView versions={versions} title="The Golfer" />
        )}
      </div>
    </section>
  );
}
