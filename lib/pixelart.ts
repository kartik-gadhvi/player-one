// ─────────────────────────────────────────────────────────────
//  PIXEL ART — sprites as text, rendered via css box-shadow.
// ─────────────────────────────────────────────────────────────

import type { CSSProperties } from "react";

export const PALETTE: Record<string, string> = {
  G: "#3bf75c", // suit
  D: "#1d8a35", // suit shade
  M: "#ff2e88", // visor
  A: "#ffb000", // boots / antenna
  W: "#d8ffe0", // highlight
  K: "#0a0a12", // outline
};

// 16 rows × 16 cols, "." = transparent
export const FRAME_RUN_A = [
  "......KKK.......",
  ".....KAAAK......",
  "....KKGGGKK.....",
  "...KGGGGGGGK....",
  "...KGMMMMWGK....",
  "...KGMMMMWGK....",
  "...KGGGGGGGK....",
  "....KKGGGKK.....",
  "...KGGGGGGGK....",
  "..KGKGGGGGKGK...",
  "..KAK.KGGGK.KAK.",
  "......KGGK......",
  ".....KGKKGK.....",
  "....KGK..KGK....",
  "...KAAK...KAAK..",
  "..KKKK.....KKKK.",
];

export const FRAME_RUN_B = [
  "......KKK.......",
  ".....KAAAK......",
  "....KKGGGKK.....",
  "...KGGGGGGGK....",
  "...KGMMMMWGK....",
  "...KGMMMMWGK....",
  "...KGGGGGGGK....",
  "....KKGGGKK.....",
  "...KGGGGGGGK....",
  "....KGGGGGK.....",
  "....KGGGGGK.....",
  ".....KGGGK......",
  "....KGKKGK......",
  "...KGK..KGK.....",
  "...KAK...KAK....",
  "...KK.....KK....",
];

export const FRAME_IDLE = [
  "......KKK.......",
  ".....KAAAK......",
  "....KKGGGKK.....",
  "...KGGGGGGGK....",
  "...KGMMMMWGK....",
  "...KGMMMMWGK....",
  "...KGGGGGGGK....",
  "....KKGGGKK.....",
  "...KGGGGGGGK....",
  "..KGGGGGGGGGK...",
  "..KGKGGGGGKGK...",
  "..KK.KGGGK.KK...",
  ".....KGKGK......",
  ".....KGKGK......",
  ".....KAKAK......",
  ".....KK.KK......",
];

export function toBoxShadow(frame: string[], px: number): string {
  const shadows: string[] = [];
  frame.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const color = PALETTE[ch];
      if (color) shadows.push(`${x * px}px ${y * px}px 0 0 ${color}`);
    });
  });
  return shadows.join(",");
}

/** Standalone sprite renderer (static frame). */
export function spriteStyle(frame: string[], px: number): CSSProperties {
  return {
    width: px,
    height: px,
    boxShadow: toBoxShadow(frame, px),
    // reserve full sprite box so layout doesn't collapse
    marginRight: px * 15,
    marginBottom: px * 15,
    display: "inline-block",
  };
}
