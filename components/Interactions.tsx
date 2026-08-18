"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/sound";
import { coinShower, decodeText, shake } from "@/lib/fx";

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────
//  GLOBAL INTERACTIONS — konami code, magnetic buttons,
//  scramble-decode on section tags. Bound once, DOM-wide.
// ─────────────────────────────────────────────────────────────

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

export default function Interactions() {
  // konami code → god mode
  useEffect(() => {
    let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      idx = key === KONAMI[idx] ? idx + 1 : key === KONAMI[0] ? 1 : 0;
      if (idx === KONAMI.length) {
        idx = 0;
        const s = useGame.getState();
        const god = !s.god;
        s.setGod(god);
        document.documentElement.toggleAttribute("data-god", god);
        if (god) {
          s.addCoin(30);
          s.showToast("★ GOD MODE — PALETTE OVERCLOCKED · +30 COINS ★");
          coinShower(28);
          shake("hard");
          if (s.soundOn) sfx.powerup();
        } else {
          s.showToast("GOD MODE OFF — BACK TO REALITY");
          if (s.soundOn) sfx.denied();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // magnetic pull on arcade buttons (desktop only)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const els = document.querySelectorAll<HTMLElement>(".btn-coin, .btn-arcade, .hud-btn");
    const cleanups: (() => void)[] = [];
    els.forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.25, ease: "power2.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.25, ease: "power2.out" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.22);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  // scramble-decode world tags as they scroll in
  useEffect(() => {
    const tags = document.querySelectorAll<HTMLElement>(".world-tag");
    const triggers: ScrollTrigger[] = [];
    tags.forEach((el) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => decodeText(el),
          onEnterBack: () => decodeText(el, 400),
        }),
      );
    });
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return null;
}
