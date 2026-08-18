"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { PLAYER } from "@/lib/data";
import { useWorld } from "@/lib/useWorld";
import QuestionBlock from "./QuestionBlock";

const CartridgeScene = dynamic(() => import("./CartridgeScene"), { ssr: false });

export default function TitleScreen() {
  const ref = useRef<HTMLElement>(null);
  useWorld(ref, "TITLE SCREEN");

  return (
    <section ref={ref} className="title-screen" id="title">
      <CartridgeScene />
      <div className="title-hiscore">HI-SCORE 999999 — TOP PLAYER: YOU?</div>
      <div className="title-presents">SURU-TRONIC® PRESENTS</div>
      <h1 className="title-name glow-g">
        <span className="chroma" data-text="KARTIK">KARTIK</span>
        <br />
        <span className="chroma" data-text="SURU">SURU</span>
      </h1>
      <p className="title-role">
        {PLAYER.headline[0]} <b>×</b> {PLAYER.headline[1]}
      </p>
      <div className="press-start" aria-hidden>▼ SCROLL TO START ▼</div>
      <QuestionBlock />
      <div className="title-copyright">© 2026 {PLAYER.name} — {PLAYER.location} — ALL PIXELS RESERVED · PSST: ↑↑↓↓←→←→BA</div>
    </section>
  );
}
