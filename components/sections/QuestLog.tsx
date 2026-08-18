"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { QUESTS } from "@/lib/data";
import { useWorld } from "@/lib/useWorld";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/sound";

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────
//  QUEST LOG — projects as game cartridges on a pinned
//  horizontal conveyor: scroll down, the shelf slides sideways.
// ─────────────────────────────────────────────────────────────

export default function QuestLog() {
  const outerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  useWorld(outerRef, "WORLD 3: QUEST LOG");

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 861px)", () => {
      const getDistance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.width = `${self.progress * 100}%`;
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, []);

  // cartridge tilt toward the cursor (desktop only)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const cards = trackRef.current?.querySelectorAll<HTMLElement>(".quest-card");
    if (!cards) return;
    const cleanups: (() => void)[] = [];
    cards.forEach((card) => {
      const rx = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power2.out" });
      const ry = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power2.out" });
      gsap.set(card, { transformPerspective: 800 });
      const move = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
      };
      const leave = () => {
        rx(0);
        ry(0);
      };
      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        card.removeEventListener("mousemove", move);
        card.removeEventListener("mouseleave", leave);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section ref={outerRef} className="quests-outer" id="quests">
      <div className="quests-head">
        <span className="world-tag">WORLD 3 — SELECTED WORK</span>
        <h2 className="world-title">
          QUEST <span className="accent">LOG</span>
        </h2>
      </div>

      <div ref={trackRef} className="quests-track">
        {QUESTS.map((q) => (
          <article
            key={q.id}
            className="pxborder quest-card"
            style={{ ["--qh" as string]: q.hue }}
            onMouseEnter={() => useGame.getState().soundOn && sfx.hover()}
          >
            <div className="quest-label">
              <div className="quest-world px">{q.world} · {q.year}</div>
              <h3 className="quest-title">{q.title}</h3>
            </div>
            <div className="quest-body">
              <div className="quest-meta">
                <span className="quest-status px" data-s={q.status}>■ {q.status}</span>
                <span className="quest-diff" title={`Difficulty ${q.difficulty}/5`}>
                  {"★".repeat(q.difficulty)}{"☆".repeat(5 - q.difficulty)}
                </span>
              </div>
              <p className="quest-desc">{q.desc}</p>
              <div className="quest-stack">
                {q.stack.map((s) => <span key={s}>{s}</span>)}
              </div>
              <div className="quest-actions">
                {q.repo && (
                  <a
                    className="btn-arcade"
                    href={q.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => useGame.getState().soundOn && sfx.select()}
                  >
                    VIEW CODE
                  </a>
                )}
                {q.live && (
                  <a className="btn-arcade alt" href={q.live} target="_blank" rel="noopener noreferrer">
                    PLAY
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="quests-progress" aria-hidden>
        <div ref={barRef} />
      </div>
    </section>
  );
}
