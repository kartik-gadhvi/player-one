"use client";

import { useEffect } from "react";
import { WORLDS } from "@/lib/data";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/sound";
import { lenisRef } from "@/lib/lenisRef";

const LABELS: Record<string, string> = {
  title: "TITLE SCREEN",
  character: "WORLD 1 — CHARACTER",
  inventory: "WORLD 2 — INVENTORY",
  quests: "WORLD 3 — QUEST LOG",
  hall: "WORLD 4 — HALL OF FAME",
  continue: "FINAL — CONTINUE?",
};

export default function WorldMenu() {
  const open = useGame((s) => s.menuOpen);
  const setOpen = useGame((s) => s.setMenuOpen);

  // pause the game world while the menu is up
  useEffect(() => {
    if (open) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const s = useGame.getState();
        s.setMenuOpen(!s.menuOpen);
        if (s.soundOn) sfx.select();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!open) return null;

  const jump = (id: string) => {
    setOpen(false);
    const s = useGame.getState();
    if (s.soundOn) sfx.powerup();
    // let lenis restart before scrolling
    requestAnimationFrame(() => {
      lenisRef.current?.start();
      lenisRef.current?.scrollTo(`#${id}`, { duration: 1.4 });
    });
  };

  return (
    <div className="wmenu" role="dialog" aria-modal="true" aria-label="World select">
      <div className="wmenu-box pxborder">
        <div className="wmenu-title px">— PAUSED —</div>
        <div className="wmenu-sub">WORLD SELECT</div>
        <ul>
          {WORLDS.map((w) => (
            <li key={w.id}>
              <button
                className="wmenu-item px"
                onClick={() => jump(w.id)}
                onMouseEnter={() => useGame.getState().soundOn && sfx.hover()}
              >
                <span className="wmenu-cursor">►</span> {LABELS[w.id]}
              </button>
            </li>
          ))}
        </ul>
        <button className="wmenu-item px wmenu-close" onClick={() => setOpen(false)}>
          <span className="wmenu-cursor">►</span> RESUME GAME [ESC]
        </button>
      </div>
    </div>
  );
}
