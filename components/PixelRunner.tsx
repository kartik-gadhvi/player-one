"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { FRAME_IDLE, FRAME_RUN_A, FRAME_RUN_B, toBoxShadow } from "@/lib/pixelart";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/sound";

// ─────────────────────────────────────────────────────────────
//  PIXEL RUNNER — a 16×16 sprite drawn entirely with box-shadow.
//  No image assets: the character IS css. He runs when you scroll,
//  jumps when you click him, and has opinions.
// ─────────────────────────────────────────────────────────────

const PX = 4;

const QUIPS = [
  "GOTTA SHIP!",
  "SMOOTH OR NOTHING.",
  "60FPS OR BUST",
  "NICE SCROLL TECHNIQUE",
  "TRY ↑↑↓↓←→←→BA",
  "HAVE YOU HIT THE ? BLOCK?",
  "COFFEE STAT: 99",
  "NO AI SLOP HERE",
];

export default function PixelRunner() {
  const [frame, setFrame] = useState(0);
  const [quip, setQuip] = useState<string | null>(null);
  const elRef = useRef<HTMLDivElement>(null);
  const jumpRef = useRef<HTMLDivElement>(null);
  const facingRef = useRef(1);
  const quipTimer = useRef<number>(0);
  const shadows = useMemo(
    () => [toBoxShadow(FRAME_IDLE, PX), toBoxShadow(FRAME_RUN_A, PX), toBoxShadow(FRAME_RUN_B, PX)],
    [],
  );

  useEffect(() => {
    let lastY = window.scrollY;
    let stillFrames = 0;
    let raf = 0;
    let tick = 0;

    const loop = () => {
      const y = window.scrollY;
      const v = y - lastY;
      lastY = y;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? y / max : 0;

      if (Math.abs(v) > 1.2) {
        facingRef.current = v >= 0 ? 1 : -1;
        stillFrames = 0;
        tick++;
        if (tick % 7 === 0) setFrame((f) => (f === 1 ? 2 : 1));
      } else {
        stillFrames++;
        if (stillFrames === 24) setFrame(0);
      }

      if (elRef.current) {
        const travel = window.innerWidth - 96;
        elRef.current.style.transform = `translateX(${16 + progress * travel}px) scaleX(${facingRef.current})`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const jump = () => {
    const j = jumpRef.current;
    if (!j) return;
    const s = useGame.getState();
    if (s.soundOn) sfx.select();
    gsap.fromTo(j, { y: 0 }, { y: -70, duration: 0.28, ease: "power2.out", yoyo: true, repeat: 1, overwrite: true });
    setQuip(QUIPS[Math.floor(Math.random() * QUIPS.length)]);
    window.clearTimeout(quipTimer.current);
    quipTimer.current = window.setTimeout(() => setQuip(null), 1800);
  };

  return (
    <>
      <div className="runner-ground" aria-hidden />
      <div ref={elRef} className="runner" onClick={jump} role="button" aria-label="Pixel character — click to make him jump" tabIndex={-1}>
        <div ref={jumpRef}>
          {quip && (
            <div className="runner-quip px" style={{ transform: `scaleX(${facingRef.current})` }}>
              {quip}
            </div>
          )}
          <div style={{ width: PX, height: PX, boxShadow: shadows[frame] }} />
        </div>
      </div>
    </>
  );
}
