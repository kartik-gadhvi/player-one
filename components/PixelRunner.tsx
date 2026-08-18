"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FRAME_IDLE, FRAME_RUN_A, FRAME_RUN_B, toBoxShadow } from "@/lib/pixelart";

// ─────────────────────────────────────────────────────────────
//  PIXEL RUNNER — a 16×16 sprite drawn entirely with box-shadow.
//  No image assets: the character IS css. He runs when you scroll.
// ─────────────────────────────────────────────────────────────

const PX = 4;

export default function PixelRunner() {
  const [frame, setFrame] = useState(0);
  const elRef = useRef<HTMLDivElement>(null);
  const facingRef = useRef(1);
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

  return (
    <>
      <div className="runner-ground" aria-hidden />
      <div ref={elRef} className="runner" aria-hidden>
        <div style={{ width: PX, height: PX, boxShadow: shadows[frame] }} />
      </div>
    </>
  );
}
