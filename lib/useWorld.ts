"use client";

import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGame } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

/** Updates the HUD world label when the section scrolls into view. */
export function useWorld(ref: RefObject<HTMLElement | null>, hudLabel: string) {
  useEffect(() => {
    if (!ref.current) return;
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 55%",
      end: "bottom 55%",
      onEnter: () => useGame.getState().setWorld(hudLabel),
      onEnterBack: () => useGame.getState().setWorld(hudLabel),
    });
    return () => st.kill();
  }, [ref, hudLabel]);
}

/** Staggered pixel-step reveal for children matching `.reveal`. */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!ref.current) return;
    const targets = ref.current.querySelectorAll(".reveal");
    const tweens: gsap.core.Tween[] = [];
    targets.forEach((el, i) => {
      tweens.push(
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "steps(5)",
            delay: (i % 4) * 0.08,
            scrollTrigger: { trigger: el, start: "top 88%" },
          },
        ),
      );
    });
    return () => tweens.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  }, [ref]);
}
