"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ─────────────────────────────────────────────────────────────
//  3D CARTRIDGE — rendered at low resolution with pixelated
//  upscaling, so even the 3D looks like it came off a CRT.
// ─────────────────────────────────────────────────────────────

function makeLabelTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#07070d";
  g.fillRect(0, 0, 256, 256);
  // stripes
  const stripes = ["#3bf75c", "#2de2e6", "#ff2e88", "#ffb000"];
  stripes.forEach((col, i) => {
    g.fillStyle = col;
    g.fillRect(0, 26 + i * 14, 256, 8);
  });
  g.fillStyle = "#d8ffe0";
  g.font = "bold 30px monospace";
  g.textAlign = "center";
  g.fillText("KARTIK", 128, 140);
  g.fillText("SURU", 128, 176);
  g.fillStyle = "#ffb000";
  g.font = "bold 17px monospace";
  g.fillText("★ PLAYER ONE ★", 128, 218);
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  return tex;
}

function Cartridge() {
  const group = useRef<THREE.Group>(null);
  const label = useMemo(makeLabelTexture, []);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.4) * 0.45 + pointer.x * 0.5;
    group.current.rotation.x = Math.cos(t * 0.3) * 0.12 + -pointer.y * 0.35;
    group.current.position.y = Math.sin(t * 0.8) * 0.18;
  });

  const shell = new THREE.MeshStandardMaterial({ color: "#1a2b1e", roughness: 0.6, metalness: 0.2 });
  const dark = new THREE.MeshStandardMaterial({ color: "#101a12", roughness: 0.8 });

  return (
    <group ref={group}>
      {/* body */}
      <mesh material={shell}>
        <boxGeometry args={[2.6, 3, 0.42]} />
      </mesh>
      {/* grip notches */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 1.12, -1.1, 0]} material={dark}>
          <boxGeometry args={[0.36, 0.8, 0.46]} />
        </mesh>
      ))}
      {/* top ridge */}
      <mesh position={[0, 1.42, 0]} material={dark}>
        <boxGeometry args={[2.2, 0.16, 0.46]} />
      </mesh>
      {/* label */}
      <mesh position={[0, 0.18, 0.215]}>
        <planeGeometry args={[1.9, 1.9]} />
        <meshStandardMaterial map={label} roughness={0.9} />
      </mesh>
      {/* connector */}
      <mesh position={[0, -1.55, 0]} material={dark}>
        <boxGeometry args={[1.8, 0.28, 0.3]} />
      </mesh>
    </group>
  );
}

function PixelStars() {
  const pts = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const n = 120;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = -2 - Math.random() * 6;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame(({ clock }) => {
    if (pts.current) pts.current.rotation.z = clock.elapsedTime * 0.015;
  });

  return (
    <points ref={pts} geometry={geo}>
      <pointsMaterial color="#3bf75c" size={0.06} sizeAttenuation={false} />
    </points>
  );
}

export default function CartridgeScene() {
  return (
    <div className="title-canvas" aria-hidden>
      <Canvas
        // low dpr + pixelated upscale = chunky retro 3D
        dpr={0.55}
        gl={{ antialias: false, alpha: true }}
        camera={{ position: [0, 0, 6], fov: 42 }}
        style={{ imageRendering: "pixelated" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 5, 6]} intensity={1.6} color="#d8ffe0" />
        <pointLight position={[-5, -2, 3]} intensity={8} color="#ff2e88" />
        <pointLight position={[5, 2, 3]} intensity={6} color="#3bf75c" />
        <Cartridge />
        <PixelStars />
      </Canvas>
    </div>
  );
}
