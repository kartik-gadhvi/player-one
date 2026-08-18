"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHECKPOINTS } from "@/lib/data";
import { useWorld, useReveal } from "@/lib/useWorld";

gsap.registerPlugin(ScrollTrigger);

export default function HallOfFame() {
  const ref = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  useWorld(ref, "WORLD 4: HALL OF FAME");
  useReveal(ref);

  // the XP line grows as you scroll through the timeline
  useEffect(() => {
    if (!ref.current || !lineRef.current) return;
    const tween = gsap.to(lineRef.current, {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 60%",
        end: "bottom 70%",
        scrub: 0.8,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section ref={ref} className="world" id="hall">
      <span className="world-tag reveal">WORLD 4 — SAVE FILE</span>
      <h2 className="world-title reveal">
        HALL OF <span className="accent">FAME</span>
      </h2>

      <div className="hall-list">
        <div className="hall-line" aria-hidden>
          <div ref={lineRef} />
        </div>
        {CHECKPOINTS.map((c) => (
          <div key={c.level} className="pxborder checkpoint reveal">
            <div className="checkpoint-lv">{c.level}</div>
            <h3 className="checkpoint-title">{c.title}</h3>
            <div className="checkpoint-meta">{c.place} — {c.period}</div>
            <p className="checkpoint-desc">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
