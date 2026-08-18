"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

// ─────────────────────────────────────────────────────────────
//  PIXEL CURSOR — replaces the native cursor on fine pointers
//  with an 8-bit arrow and a trail of decaying pixel sparks.
// ─────────────────────────────────────────────────────────────

const TRAIL = 6;

export default function PixelCursor() {
  const arrowRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.dataset.cursor = "px";

    const arrow = arrowRef.current!;
    const xTo = gsap.quickTo(arrow, "x", { duration: 0.08, ease: "none" });
    const yTo = gsap.quickTo(arrow, "y", { duration: 0.08, ease: "none" });

    const trails = trailRefs.current.filter(Boolean) as HTMLDivElement[];
    const tTo = trails.map((t, i) => ({
      x: gsap.quickTo(t, "x", { duration: 0.16 + i * 0.07, ease: "power2.out" }),
      y: gsap.quickTo(t, "y", { duration: 0.16 + i * 0.07, ease: "power2.out" }),
    }));

    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      tTo.forEach((t) => {
        t.x(e.clientX);
        t.y(e.clientY);
      });
    };

    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const hot = t.closest("a, button, .inv-slot, .qblock, .runner");
      arrow.classList.toggle("hot", !!hot);
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    return () => {
      delete document.documentElement.dataset.cursor;
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <div className="cursor-layer" aria-hidden>
      {Array.from({ length: TRAIL }, (_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="cursor-spark"
          style={{ opacity: 0.55 - i * 0.08, width: 6 - i * 0.5, height: 6 - i * 0.5 }}
        />
      ))}
      <div ref={arrowRef} className="cursor-arrow" />
    </div>
  );
}
