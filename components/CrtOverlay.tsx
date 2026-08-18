"use client";

import { useGame } from "@/lib/store";

export default function CrtOverlay() {
  const crtOn = useGame((s) => s.crtOn);
  if (!crtOn) return null;
  return (
    <div className="crt" aria-hidden>
      <div className="flicker" />
    </div>
  );
}
