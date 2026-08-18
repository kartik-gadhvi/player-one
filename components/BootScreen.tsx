"use client";

import { useEffect, useRef, useState } from "react";
import { useGame } from "@/lib/store";

const BOOT_LINES = [
  "SURU-TRONIC SYSTEM CHECK...",
  "LOADING SPRITES........ OK",
  "LOADING SHADERS........ OK",
  "CALIBRATING CRT........ OK",
  "COFFEE MODULE.......... OK",
];

export default function BootScreen() {
  const setBooted = useGame((s) => s.setBooted);
  const [progress, setProgress] = useState(0);
  const [line, setLine] = useState(0);
  const [off, setOff] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // chunky, stepped loading — real consoles never loaded smoothly
    const steps = [8, 21, 34, 34, 52, 67, 71, 88, 100];
    let i = 0;
    const t = setInterval(() => {
      if (i < steps.length) {
        setProgress(steps[i]);
        setLine(Math.min(BOOT_LINES.length - 1, Math.floor((steps[i] / 100) * BOOT_LINES.length)));
        i++;
      } else {
        clearInterval(t);
        setOff(true);
        setTimeout(() => setBooted(true), 450);
      }
    }, 220);
    return () => clearInterval(t);
  }, [setBooted]);

  return (
    <div className={`boot${off ? " off" : ""}`} role="status" aria-label="Loading">
      <div className="boot-inner">
        <div className="boot-logo glow-g">SURU-TRONIC®</div>
        <div className="boot-sub">ENTERTAINMENT SYSTEM // 2026</div>
        <div className="boot-bar">
          <div ref={barRef} style={{ width: `${progress}%` }} />
        </div>
        <div className="boot-hint">{BOOT_LINES[line]}</div>
      </div>
    </div>
  );
}
