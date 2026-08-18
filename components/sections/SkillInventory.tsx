"use client";

import { useRef } from "react";
import { INVENTORY } from "@/lib/data";
import { useWorld, useReveal } from "@/lib/useWorld";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/sound";

export default function SkillInventory() {
  const ref = useRef<HTMLElement>(null);
  useWorld(ref, "WORLD 2: INVENTORY");
  useReveal(ref);

  return (
    <section ref={ref} className="world" id="inventory">
      <span className="world-tag reveal">WORLD 2 — EQUIPMENT</span>
      <h2 className="world-title reveal">
        INVENTORY <span className="accent">[{INVENTORY.length}/64]</span>
      </h2>

      <div className="inv-grid">
        {INVENTORY.map((item) => (
          <div
            key={item.name}
            className="inv-slot reveal"
            data-r={item.rarity}
            tabIndex={0}
            role="button"
            onMouseEnter={() => useGame.getState().soundOn && sfx.hover()}
            onClick={() => {
              const s = useGame.getState();
              s.showToast(`EQUIPPED: ${item.name.toUpperCase()} — ${item.effect}`);
              if (s.soundOn) sfx.powerup();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                const s = useGame.getState();
                s.showToast(`EQUIPPED: ${item.name.toUpperCase()} — ${item.effect}`);
                if (s.soundOn) sfx.powerup();
              }
            }}
          >
            <div className="inv-tip">{item.effect}</div>
            <span className="inv-glyph px" aria-hidden>{item.glyph}</span>
            <span className="inv-name">{item.name}</span>
            <span className="inv-rarity">{item.rarity}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
