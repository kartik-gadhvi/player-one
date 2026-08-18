"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/sound";
import { shake } from "@/lib/fx";

// ─────────────────────────────────────────────────────────────
//  ? BLOCK — punch it, coins come out. Everyone knows the rules.
// ─────────────────────────────────────────────────────────────

const MAX_HITS = 8;

export default function QuestionBlock() {
  const blockRef = useRef<HTMLButtonElement>(null);
  const [hits, setHits] = useState(0);
  const depleted = hits >= MAX_HITS;

  const punch = () => {
    const block = blockRef.current;
    if (!block) return;
    const game = useGame.getState();

    if (depleted) {
      if (game.soundOn) sfx.denied();
      gsap.fromTo(block, { x: -3 }, { x: 3, duration: 0.08, repeat: 3, yoyo: true, clearProps: "x" });
      game.showToast("BLOCK EMPTY. NICE TRY.");
      return;
    }

    setHits((h) => h + 1);
    game.addCoin();
    if (game.soundOn) sfx.coin();
    if (hits + 1 === MAX_HITS) {
      game.showToast("BLOCK DEPLETED — +8 COINS EARNED");
      shake("soft");
    }

    // block bump
    gsap.fromTo(block, { y: 0 }, { y: -14, duration: 0.09, ease: "steps(2)", yoyo: true, repeat: 1 });

    // coin pops out and arcs away
    const coin = document.createElement("div");
    coin.className = "qcoin";
    coin.textContent = "◉";
    block.parentElement!.appendChild(coin);
    gsap.fromTo(
      coin,
      { x: 14, y: 0, opacity: 1 },
      {
        x: 14 + (Math.random() * 60 - 30),
        y: -90 - Math.random() * 40,
        opacity: 0,
        duration: 0.7,
        ease: "power1.out",
        onComplete: () => coin.remove(),
      },
    );
  };

  return (
    <div className="qblock-wrap" aria-hidden>
      <button
        ref={blockRef}
        className={`qblock px${depleted ? " depleted" : ""}`}
        onClick={punch}
        tabIndex={-1}
      >
        {depleted ? "" : "?"}
      </button>
    </div>
  );
}
