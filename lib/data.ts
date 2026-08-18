// ─────────────────────────────────────────────────────────────
//  GAME DATA — all portfolio content lives here. Edit freely.
// ─────────────────────────────────────────────────────────────

export const PLAYER = {
  name: "KARTIK SURU",
  tag: "PLAYER ONE",
  class: "FRONTEND ENGINEER",
  guild: "P19 GmbH",
  location: "MAGDEBURG, DE",
  bio: [
    "I build interactive UIs, 3D web experiences and design-engineering work — the part where pixels meet logic.",
    "Currently shipping production interfaces by day and levelling up a master's degree at Otto von Guericke University Magdeburg by night.",
    "Personal rule: if it isn't smooth, it isn't shipped.",
  ],
  motto: "if (!shipped) keepBuilding();",
  stats: [
    { label: "CREATIVITY", value: 92 },
    { label: "TYPE-SAFETY", value: 88 },
    { label: "MOTION", value: 90 },
    { label: "3D / WEBGL", value: 78 },
    { label: "COFFEE", value: 99 },
  ],
  links: {
    github: "https://github.com/Kartik-Gadhvi",
    linkedin: "https://www.linkedin.com/in/kartik-suru-004b47218/",
    email: "mailto:kartiksuru@gmail.com",
  },
};

export type Item = {
  name: string;
  glyph: string; // short glyph rendered in the slot
  rarity: "common" | "rare" | "epic" | "legendary";
  effect: string;
};

export const INVENTORY: Item[] = [
  { name: "React",        glyph: "⚛",  rarity: "legendary", effect: "+40 COMPONENT DMG" },
  { name: "Next.js",      glyph: "N",  rarity: "legendary", effect: "+35 RENDER SPEED" },
  { name: "TypeScript",   glyph: "TS", rarity: "epic",      effect: "+30 BUG RESIST" },
  { name: "Three.js",     glyph: "▲",  rarity: "epic",      effect: "UNLOCKS 3RD DIMENSION" },
  { name: "GSAP",         glyph: "~",  rarity: "epic",      effect: "+28 MOTION FLUIDITY" },
  { name: "Tailwind",     glyph: "≋",  rarity: "rare",      effect: "+22 STYLE AGILITY" },
  { name: "Unity / C#",   glyph: "◇",  rarity: "epic",      effect: "GAME ENGINE MASTERY" },
  { name: "Python",       glyph: "py", rarity: "rare",      effect: "+20 ML AFFINITY" },
  { name: "Node.js",      glyph: "⬢",  rarity: "rare",      effect: "+18 BACKEND REACH" },
  { name: "Framer Motion",glyph: "◎",  rarity: "rare",      effect: "+16 MICRO-DELIGHT" },
  { name: "Git",          glyph: "⑂",  rarity: "common",    effect: "TIME TRAVEL LV.3" },
  { name: "WebGL Shaders",glyph: "░",  rarity: "legendary", effect: "??? (STILL GRINDING)" },
];

export type Quest = {
  id: string;
  title: string;
  world: string;
  year: string;
  status: "CLEARED" | "IN PROGRESS";
  difficulty: 1 | 2 | 3 | 4 | 5;
  desc: string;
  stack: string[];
  repo?: string;
  live?: string;
  hue: number; // cartridge tint
};

export const QUESTS: Quest[] = [
  {
    id: "q1",
    title: "3D RESPONSIVE PORTFOLIO",
    world: "WORLD 1-1",
    year: "2024",
    status: "CLEARED",
    difficulty: 4,
    desc: "An interactive 3D portfolio where the camera glides through a scene as you scroll. Next.js + React + Tailwind, running smooth on phones too.",
    stack: ["Next.js", "React", "Three.js", "Tailwind"],
    repo: "https://github.com/Kartik-Gadhvi/3d-Responsive-portfolio",
    hue: 140,
  },
  {
    id: "q2",
    title: "HCAI SYMPOSIUM '24 + '25",
    world: "WORLD 1-2",
    year: "2024–25",
    status: "CLEARED",
    difficulty: 3,
    desc: "Official websites for the Human-Centered AI Symposium at OVGU Magdeburg — two editions, real deadlines, real attendees.",
    stack: ["HTML", "CSS", "JS"],
    repo: "https://github.com/Kartik-Gadhvi/symposium2024",
    hue: 320,
  },
  {
    id: "q3",
    title: "DRL PICK-AND-PLACE",
    world: "WORLD 2-1",
    year: "2025–26",
    status: "CLEARED",
    difficulty: 5,
    desc: "Deep reinforcement learning research: a DQN-based choreographer for hierarchical robot pick-and-place tasks, with robustness testing.",
    stack: ["Python", "PyTorch", "RL"],
    repo: "https://github.com/Kartik-Gadhvi/AIR_2026_DQN",
    hue: 40,
  },
  {
    id: "q4",
    title: "CLASSROOMS (THESIS)",
    world: "WORLD 2-2",
    year: "2026",
    status: "IN PROGRESS",
    difficulty: 5,
    desc: "Master's thesis build — an interactive classroom system in Unity/C#. The final boss. Currently mid-fight.",
    stack: ["Unity", "C#"],
    repo: "https://github.com/Kartik-Gadhvi/Classrooms",
    hue: 200,
  },
  {
    id: "q5",
    title: "SPACESHIP MADNESS",
    world: "BONUS STAGE",
    year: "2023",
    status: "CLEARED",
    difficulty: 2,
    desc: "A pygame space shooter, because every dev needs at least one game with lasers. Deployed to the browser via WebAssembly.",
    stack: ["Python", "Pygame"],
    repo: "https://github.com/Kartik-Gadhvi/spaceship-madness",
    hue: 0,
  },
  {
    id: "q6",
    title: "iPHONE 15 CLONE",
    world: "BONUS STAGE",
    year: "2024",
    status: "CLEARED",
    difficulty: 3,
    desc: "Pixel-faithful rebuild of Apple's iPhone 15 landing page — scroll-driven video, GSAP choreography, obsessive detail.",
    stack: ["React", "GSAP", "Three.js"],
    repo: "https://github.com/Kartik-Gadhvi/Iphone-15-Website-Clone",
    hue: 260,
  },
];

export type Checkpoint = {
  level: string;
  title: string;
  place: string;
  period: string;
  desc: string;
};

export const CHECKPOINTS: Checkpoint[] = [
  {
    level: "LV.1",
    title: "GAME START — B.TECH",
    place: "India",
    period: "2018 – 2022",
    desc: "Tutorial complete. Learned the fundamentals, discovered that making things move on screen is the best feeling in software.",
  },
  {
    level: "LV.2",
    title: "NEW REGION — M.SC.",
    place: "OVGU Magdeburg, Germany",
    period: "2023 – NOW",
    desc: "Changed continents, kept building. Human-centered AI, reinforcement learning, and far too many university websites.",
  },
  {
    level: "LV.3",
    title: "GUILD JOINED — P19 GmbH",
    place: "Germany",
    period: "2024 – NOW",
    desc: "Frontend engineer on real products for real clients. Shipping production UIs, AI-powered tools and demos that close deals.",
  },
  {
    level: "LV.?",
    title: "NEXT AREA LOCKED",
    place: "???",
    period: "SOON",
    desc: "WebGL shaders, Rust, and whatever ships next. This save file is still being written.",
  },
];

export const WORLDS = [
  { id: "title",     hud: "TITLE" },
  { id: "character", hud: "W1: CHARACTER" },
  { id: "inventory", hud: "W2: INVENTORY" },
  { id: "quests",    hud: "W3: QUEST LOG" },
  { id: "hall",      hud: "W4: HALL OF FAME" },
  { id: "continue",  hud: "FINAL: CONTINUE?" },
];
