"use client";

import { create } from "zustand";

type GameState = {
  booted: boolean;
  coins: number;
  world: string;
  soundOn: boolean;
  crtOn: boolean;
  setBooted: (b: boolean) => void;
  addCoin: (n?: number) => void;
  setWorld: (w: string) => void;
  toggleSound: () => void;
  toggleCrt: () => void;
};

export const useGame = create<GameState>((set) => ({
  booted: false,
  coins: 0,
  world: "TITLE",
  soundOn: false,
  crtOn: true,
  setBooted: (booted) => set({ booted }),
  addCoin: (n = 1) => set((s) => ({ coins: Math.min(9999, s.coins + n) })),
  setWorld: (world) => set({ world }),
  toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
  toggleCrt: () => set((s) => ({ crtOn: !s.crtOn })),
}));
