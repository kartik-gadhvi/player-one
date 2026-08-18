"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGame } from "@/lib/store";
import { sfx } from "@/lib/sound";
import { lenisRef } from "@/lib/lenisRef";
import BootScreen from "./BootScreen";
import Hud from "./Hud";
import CrtOverlay from "./CrtOverlay";
import PixelRunner from "./PixelRunner";
import PixelCursor from "./PixelCursor";
import Interactions from "./Interactions";
import Toast from "./Toast";
import WorldMenu from "./WorldMenu";
import TitleScreen from "./TitleScreen";
import CharacterSelect from "./sections/CharacterSelect";
import SkillInventory from "./sections/SkillInventory";
import QuestLog from "./sections/QuestLog";
import HallOfFame from "./sections/HallOfFame";
import ContinueScreen from "./sections/ContinueScreen";

gsap.registerPlugin(ScrollTrigger);

export default function GameShell() {
  const booted = useGame((s) => s.booted);
  const mainRef = useRef<HTMLElement>(null);

  // Lenis <-> ScrollTrigger sync
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1.05 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // coin drip: earn a coin every ~600px scrolled
  useEffect(() => {
    let last = 0;
    let acc = 0;
    const onScroll = () => {
      const y = window.scrollY;
      acc += Math.abs(y - last);
      last = y;
      while (acc >= 600) {
        acc -= 600;
        useGame.getState().addCoin();
        if (useGame.getState().soundOn) sfx.coin();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // refresh triggers once the boot overlay is gone (layout settles)
  useEffect(() => {
    if (booted) ScrollTrigger.refresh();
  }, [booted]);

  return (
    <>
      <div className="game-bg" aria-hidden />
      {!booted && <BootScreen />}
      <Hud />
      <main ref={mainRef}>
        <TitleScreen />
        <CharacterSelect />
        <SkillInventory />
        <QuestLog />
        <HallOfFame />
        <ContinueScreen />
      </main>
      <PixelRunner />
      <PixelCursor />
      <Interactions />
      <Toast />
      <WorldMenu />
      <CrtOverlay />
    </>
  );
}
