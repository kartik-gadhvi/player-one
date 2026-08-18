"use client";

// ─────────────────────────────────────────────────────────────
//  CHIPTUNE SYNTH — zero-asset 8-bit sound effects via WebAudio.
//  Square/triangle oscillators only, like the real hardware.
// ─────────────────────────────────────────────────────────────

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function blip(
  freq: number,
  duration: number,
  type: OscillatorType = "square",
  volume = 0.04,
  slideTo?: number,
) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + duration);
  gain.gain.setValueAtTime(volume, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + duration);
}

export const sfx = {
  hover: () => blip(880, 0.05, "square", 0.02),
  select: () => {
    blip(523.25, 0.07, "square", 0.035);
    setTimeout(() => blip(783.99, 0.09, "square", 0.035), 60);
  },
  coin: () => {
    blip(987.77, 0.06, "square", 0.03);
    setTimeout(() => blip(1318.51, 0.18, "square", 0.03), 55);
  },
  powerup: () => {
    [523, 659, 783, 1046].forEach((f, i) => setTimeout(() => blip(f, 0.09, "square", 0.03), i * 70));
  },
  boot: () => {
    blip(110, 0.4, "triangle", 0.05, 440);
    setTimeout(() => blip(880, 0.25, "square", 0.03), 350);
  },
  denied: () => blip(150, 0.2, "sawtooth", 0.04, 80),
};

export type SfxName = keyof typeof sfx;
