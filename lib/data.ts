// ─────────────────────────────────────────────────────────────
//  GAME DATA — all portfolio content lives here. Edit freely.
// ─────────────────────────────────────────────────────────────

export const PLAYER = {
  name: "KARTIK SURU",
  tag: "PLAYER ONE",
  class: "FRONTEND DEVELOPER",
  headline: ["DIGITAL ENGINEER", "VIBE CODER"],
  guild: "P19 GmbH",
  location: "MAGDEBURG, DE",
  langs: "SPEAKS: GU · HI · EN · DE (LV.A2)",
  bio: [
    "I build interactive UIs, 3D web experiences and design-engineering work — the part where pixels meet logic.",
    "By day I ship production interfaces at P19 GmbH. By night I'm finishing an M.Sc. in Digital Engineering at Otto von Guericke University Magdeburg, where I also work as a research assistant.",
    "Before all that I was a biomedical engineer — I hold a registered design patent for a transparent smartphone with an opaque mode. Long story. Ask me about it.",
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
    email: "mailto:kartik.j.suru@gmail.com",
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
  { name: "MCP / LLMs",   glyph: "☰",  rarity: "epic",      effect: "+25 AI WHISPERING" },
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
    title: "TUTORIAL — BIOMEDICAL ENG.",
    place: "Gujarat, India",
    period: "2016 – 2022",
    desc: "Diploma, then B.E. in biomedical engineering. Built and tested real medical devices at Brainiac Healthcare, learned PCB design, and picked up a registered design patent: a transparent smartphone with an opaque mode.",
  },
  {
    level: "LV.2",
    title: "CLASS CHANGE — FULL-STACK DEV",
    place: "WZero · Rajkot, India",
    period: "2022 – 2023",
    desc: "Respec'd from hardware to software. First dev job, first production code, and the discovery that making pixels move is the best feeling in engineering.",
  },
  {
    level: "LV.3",
    title: "NEW REGION — M.SC. DIGITAL ENG.",
    place: "OVGU Magdeburg, Germany",
    period: "2024 – 2026",
    desc: "Changed continents, kept building. Digital engineering, human-centered AI, reinforcement learning research — plus a side quest as research study assistant since 2025.",
  },
  {
    level: "LV.4",
    title: "GUILD JOINED — P19 GmbH",
    place: "Magdeburg, Germany",
    period: "2025 – NOW",
    desc: "Frontend developer on real products for real clients. Production UIs, AI-powered tools, MCP integrations and demos that close deals.",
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
