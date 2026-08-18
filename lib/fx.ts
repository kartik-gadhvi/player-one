"use client";

// ─────────────────────────────────────────────────────────────
//  FX HELPERS — screen shake, coin shower, text decode.
// ─────────────────────────────────────────────────────────────

/** Brief 8-bit screen shake. */
export function shake(intensity: "soft" | "hard" = "soft") {
  const el = document.body;
  el.classList.remove("shake-soft", "shake-hard");
  // restart the animation
  void el.offsetWidth;
  el.classList.add(intensity === "hard" ? "shake-hard" : "shake-soft");
  window.setTimeout(() => el.classList.remove("shake-soft", "shake-hard"), 400);
}

/** Rain pixel coins across the viewport (god mode, big rewards). */
export function coinShower(count = 24) {
  for (let i = 0; i < count; i++) {
    const c = document.createElement("div");
    c.className = "fx-coin";
    c.textContent = "◉";
    c.style.left = `${Math.random() * 100}vw`;
    c.style.animationDelay = `${Math.random() * 0.8}s`;
    c.style.fontSize = `${14 + Math.random() * 14}px`;
    document.body.appendChild(c);
    window.setTimeout(() => c.remove(), 2600);
  }
}

const GLYPHS = "▓▒░#%01<>/*+█";

/** Scramble-decode a text element, arcade style. Returns a cancel fn. */
export function decodeText(el: HTMLElement, duration = 700): () => void {
  const original = el.dataset.decodeText ?? el.textContent ?? "";
  el.dataset.decodeText = original;
  const start = performance.now();
  let raf = 0;

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const resolved = Math.floor(t * original.length);
    let out = original.slice(0, resolved);
    for (let i = resolved; i < original.length; i++) {
      out += original[i] === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    }
    el.textContent = out;
    if (t < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
  return () => {
    cancelAnimationFrame(raf);
    el.textContent = original;
  };
}
