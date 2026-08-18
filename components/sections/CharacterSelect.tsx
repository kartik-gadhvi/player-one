"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PLAYER } from "@/lib/data";
import { FRAME_IDLE, spriteStyle } from "@/lib/pixelart";
import { useWorld, useReveal } from "@/lib/useWorld";

gsap.registerPlugin(ScrollTrigger);

export default function CharacterSelect() {
  const ref = useRef<HTMLElement>(null);
  useWorld(ref, "WORLD 1: CHARACTER");
  useReveal(ref);

  // stat bars fill on scroll, stepped like real 8-bit meters
  useEffect(() => {
    if (!ref.current) return;
    const fills = ref.current.querySelectorAll<HTMLElement>(".stat-fill");
    const tweens: gsap.core.Tween[] = [];
    fills.forEach((el) => {
      tweens.push(
        gsap.to(el, {
          width: `${el.dataset.value}%`,
          duration: 0.9,
          ease: "steps(9)",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }),
      );
    });
    return () => tweens.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  }, []);

  return (
    <section ref={ref} className="world" id="character">
      <span className="world-tag reveal">WORLD 1 — PLAYER PROFILE</span>
      <h2 className="world-title reveal">
        CHOOSE YOUR <span className="accent">FIGHTER</span>
      </h2>

      <div className="char-grid">
        <div className="pxborder char-card reveal">
          <div className="char-frame">
            <span style={spriteStyle(FRAME_IDLE, 9)} aria-label="Pixel avatar of Kartik" role="img" />
          </div>
          <div className="char-name px">{PLAYER.name}</div>
          <div className="char-meta">
            {PLAYER.class} @ {PLAYER.guild}
            <br />
            {PLAYER.location}
            <br />
            {PLAYER.langs}
          </div>
          <div style={{ marginTop: 20 }}>
            {PLAYER.stats.map((s) => (
              <div key={s.label} className="stat-row">
                <span className="stat-label">{s.label}</span>
                <div className="stat-track">
                  <div className="stat-fill" data-value={s.value} />
                </div>
                <span className="stat-num">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="char-bio">
          {PLAYER.bio.map((p, i) => (
            <p key={i} className="reveal">{p}</p>
          ))}
          <div className="motto reveal">{PLAYER.motto}</div>
        </div>
      </div>
    </section>
  );
}
