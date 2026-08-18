"use client";

import { useEffect, useRef, useState } from "react";
import { PLAYER } from "@/lib/data";
import { useWorld, useReveal } from "@/lib/useWorld";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/sound";

export default function ContinueScreen() {
  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(9);
  useWorld(ref, "FINAL STAGE: CONTINUE?");
  useReveal(ref);

  // arcade continue countdown: 9 → 0, then loops back (mercy mode)
  useEffect(() => {
    const t = setInterval(() => setCount((c) => (c <= 0 ? 9 : c - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const clickSfx = () => useGame.getState().soundOn && sfx.select();

  return (
    <section ref={ref} className="continue-screen" id="continue">
      <h2 className="continue-title reveal">CONTINUE?</h2>
      <div className="continue-count glow-m reveal" aria-hidden>{count}</div>
      <p className="continue-sub reveal">
        The run doesn&apos;t have to end here. I&apos;m open to frontend roles, creative
        collaborations, and any project where pixels need to feel alive.
        Insert coin below.
      </p>
      <div className="continue-actions reveal">
        <a className="btn-coin" href={PLAYER.links.github} target="_blank" rel="noopener noreferrer" onClick={clickSfx}>
          ► GITHUB
        </a>
        <a className="btn-coin m" href={PLAYER.links.linkedin} target="_blank" rel="noopener noreferrer" onClick={clickSfx}>
          ► LINKEDIN
        </a>
        <a className="btn-coin a" href={PLAYER.links.email} onClick={clickSfx}>
          ► SEND MESSAGE
        </a>
      </div>
      <div className="continue-footer reveal">
        NO CREDITS REQUIRED — BUILT WITH NEXT.JS · LENIS · GSAP · THREE.JS — HANDCRAFTED PIXELS, ZERO TEMPLATES
      </div>
    </section>
  );
}
