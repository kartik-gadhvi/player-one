"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

export default function Hud() {
  const coins = useGame((s) => s.coins);
  const world = useGame((s) => s.world);
  const soundOn = useGame((s) => s.soundOn);
  const crtOn = useGame((s) => s.crtOn);
  const toggleSound = useGame((s) => s.toggleSound);
  const toggleCrt = useGame((s) => s.toggleCrt);
  const xpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: () => document.documentElement.scrollHeight - window.innerHeight,
      onUpdate: (self) => {
        if (xpRef.current) xpRef.current.style.width = `${self.progress * 100}%`;
      },
    });
    return () => st.kill();
  }, []);

  return (
    <header className="hud">
      <div className="hud-group">
        <span className="hud-hearts" aria-label="Lives">
          1UP <span>♥ ♥ ♥</span>
        </span>
        <span className="hud-coin">
          <span className="coin-icon">◉</span> ×{String(coins).padStart(3, "0")}
        </span>
      </div>
      <div className="hud-group hud-hide-sm">
        <span className="hud-world">{world}</span>
      </div>
      <div className="hud-group">
        <button
          className={`hud-btn${soundOn ? " on" : ""}`}
          onClick={() => {
            toggleSound();
            if (!soundOn) sfx.powerup();
          }}
          aria-pressed={soundOn}
        >
          SND {soundOn ? "ON" : "OFF"}
        </button>
        <button
          className={`hud-btn${crtOn ? " on" : ""}`}
          onClick={() => {
            toggleCrt();
            if (soundOn) sfx.select();
          }}
          aria-pressed={crtOn}
        >
          CRT {crtOn ? "ON" : "OFF"}
        </button>
        <button
          className="hud-btn"
          onClick={() => {
            useGame.getState().setMenuOpen(true);
            if (soundOn) sfx.select();
          }}
        >
          MENU
        </button>
      </div>
      <div className="hud-xp" aria-hidden>
        <div ref={xpRef} />
      </div>
    </header>
  );
}
