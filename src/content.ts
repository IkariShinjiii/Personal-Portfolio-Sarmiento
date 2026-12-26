import type { GearItem } from "@/components/GearCarousel";

export const person = {
  name: "Kervin Sarmiento",
  role: "Full Stacked Developer",
  summary: "I build web apps and desktop apps like Gabay, and I'm studying at USA.",
  initials: "KS",
};

export const about = [
  { title: "Education", text: "BS Information Technology, 3rd year, at the University of San Agustin, Iloilo (USA)." },
  { title: "Building", text: "Mind Bridge, my capstone, defended in November 2026. ACUA, an online catalog for handmade accessories. Gabay, a free Windows notch app, now open source. Kape Lokal, a cafe map of Iloilo. Ñuwave, a QR menu for a coffee shop. UTM Esports, a team website I am building with Cascade Development Group. GovPath, a hackathon guide to Iloilo City services. Shinji OS, my personal console." },
  { title: "Side hobby", text: "For fun I make Roblox games in Roblox Studio. Right now that is Pixel Drag, a pixel-art drag racing game. It is a hobby outside my client and school work." },
];

// Newest first. Logos are optional: leave `logo` empty to show the school's initials.
export const education = [
  {
    title: "Bachelor of Science in Information Technology (BSIT)",
    logo: "",
    school: "University of San Agustin",
    detail: "3rd-Year Undergraduate Student",
    years: "2024 - Present",
    place: "Iloilo City, Philippines",
    focus: "Web Systems Development, Full-Stack Architecture, Database Systems, Object-Oriented Programming",
  },
  {
    title: "Senior High School, STEM Track",
    logo: "",
    school: "University of San Agustin",
    detail: "",
    years: "2022 - 2024",
    place: "Iloilo City, Philippines",
    focus: "STEM",
  },
  {
    title: "Junior High School",
    logo: "",
    school: "Georgia International Academy",
    detail: "",
    years: "2018 - 2022",
    place: "Iloilo City, Philippines",
    focus: "",
  },
];

export const mindset = {
  heading: "Mindset",
  text: "I like to understand the problem first, then build something clear and reliable.",
  closing: "Still learning: full-stack development and networking basics.",
  // Cards in the hover-cycled stack: real project screenshots.
  stack: [
    { label: "Mind Bridge", image: "/projects/mind-bridge.jpg", position: "left top" },
    { label: "ACUA", image: "/projects/acua.jpg", position: "center top" },
    { label: "Pixel Drag", image: "/projects/pixel-drag.jpg", position: "78% top" },
    { label: "Gabay", image: "/projects/gabay.jpg", position: "center" },
  ],
};

export const craft = {
  heading: "Craft",
  text: "I build web apps and desktop apps that work for real users.",
  closing: "Open for freelance projects and internships: web apps, desktop apps and student-focused sites.",
  status: "Open for freelance work",
  strips: [
    ["tailwindcss", "typescript", "react", "vite", "supabase", "firebase", "git"],
    ["github", "vercel", "gsap", "framer", "figma", "robloxstudio", "cisco", "lua", "nodedotjs", "javascript", "html5", "css"],
  ],
};

export const location = { city: "Iloilo City", country: "Philippines", coords: "10.7202° N, 122.5621° E", timezone: "GMT+8" };

export const services = [
  {
    title: "Websites & landing pages",
    text: "Fast, mobile-friendly sites for shops, small businesses and events, like the QR menu I built for a Jaro coffee shop.",
    tags: ["React", "Next.js", "Tailwind"],
  },
  {
    title: "Web apps",
    text: "Sign-in, databases, booking, maps and admin dashboards, like Mind Bridge, ACUA and Kape Lokal.",
    tags: ["TypeScript", "Supabase", "Firebase"],
  },
  {
    title: "Desktop apps",
    text: "Windows apps with a clean interface, built with Electron and React, like Gabay.",
    tags: ["Electron", "React", "Windows"],
  },
];

export const projects = [
  {
    n: "01",
    category: "Capstone",
    title: "Mind Bridge",
    summary: "A student wellness platform designed for the University of San Agustin: private check-ins, peer facilitator booking and confidential chat, with a breathing reset and a printable result summary. Defended in November 2026.",
    tags: ["Firebase", "Role-based access", "Defended 2026"],
    href: "https://mind-bridge-omega.vercel.app",
    tone: "from-red-800 to-rose-950",
    image: "/projects/mind-bridge.jpg",
    imageAlt: "Mind Bridge landing page in the University of San Agustin crimson: Ask for help quietly, reach a peer facilitator sooner, with the four steps from check-in to chat.",
    imagePosition: "left top",
  },
  {
    n: "02",
    category: "Online catalog",
    title: "ACUA website",
    summary: "An online catalog for a handmade accessories brand, with collections, sales, an admin dashboard, newsletters and an AI concierge. Still in active development.",
    tags: ["React", "Supabase", "In development"],
    href: "https://acuaph.com",
    tone: "from-yellow-800 to-stone-950",
    image: "/projects/acua.jpg",
    imageAlt: "ACUA home page hero over rippling water: From Isla to City, handcrafted accessories.",
    imagePosition: "center top",
  },
  {
    n: "03",
    category: "Desktop app",
    title: "Gabay",
    summary: "A free, open-source Windows app that folds the taskbar into an iPhone-style notch, with a dock, launcher, clipboard, notes, timers and weather one hover away. Now at version 1.6 with automatic updates.",
    tags: ["Electron", "TypeScript", "Open source"],
    href: "https://gabay-desktop.vercel.app",
    tone: "from-teal-700 to-slate-900",
    image: "/projects/gabay.jpg",
    imageAlt: "Gabay title screen: Your Windows taskbar, folded into a notch, with the notch showing time, weather and battery at the top.",
    imagePosition: "center",
  },
  {
    n: "04",
    category: "Web app",
    title: "Kape Lokal",
    summary: "A local cafe finder for Iloilo City: a dark map of independent cafes, filters for specialty coffee and matcha, menus, and Directions in Google Maps. In English and Filipino.",
    tags: ["Next.js", "MapLibre", "In development"],
    href: "https://kape-lokal.vercel.app",
    tone: "from-orange-700 to-stone-900",
    image: "/projects/kape-lokal.jpg",
    imageAlt: "Kape Lokal map of Iloilo City on a dark basemap, with cafe pins and filters for Specialty, Matcha, Has menu and Include chains.",
    imagePosition: "center",
  },
  {
    n: "05",
    category: "Team project",
    title: "UTM Esports website",
    summary: "The website for the UTM Esports team: tryouts, a Discord invite, results, teams, events and highlights. My first project with Cascade Development Group (CDG), where I handle deployment, analytics and quality. Still in development.",
    tags: ["Next.js", "GSAP", "In development"],
    href: "https://utm-esports.vercel.app",
    tone: "from-red-600 to-stone-950",
    image: "/projects/utm-esports.jpg",
    imageAlt: "UTM Esports home page: United we are stronger, in white on red beside the black UTM dragon, with Join the squad and Discord buttons.",
    imagePosition: "center",
  },
  {
    n: "06",
    category: "Hackathon",
    title: "GovPath",
    summary: "An independent guide to Iloilo City government services: ask in English, Filipino or Hiligaynon, get a cited answer, then a map to the right office. A prototype by team Black Bulls for Code 99: CSS Hackathon 2027, where I worked on map pin accuracy, the backend and answer tests.",
    tags: ["React", "Express", "Team project"],
    href: "https://govpath-tau.vercel.app",
    tone: "from-indigo-700 to-slate-950",
    image: "/projects/govpath.jpg",
    imageAlt: "GovPath home page: Know what to bring, what to pay, and where to go, with a question box and two phones showing the chat and a map of Iloilo City.",
    imagePosition: "center",
  },
  {
    n: "07",
    category: "Personal tool",
    title: "Shinji OS",
    summary: "My own command console: projects, notes, voice and Claude Code skills on one screen, running locally on my PC. The link opens a demo with no personal data.",
    tags: ["Next.js", "Claude Code", "Demo"],
    href: "https://shinji-os.vercel.app",
    tone: "from-violet-800 to-zinc-950",
    image: "/projects/shinji-os.jpg",
    imageAlt: "Shinji OS console on a near-black background: a purple hexagon memory map in the centre, project counts on the left, and skill buttons and voice on the right.",
    imagePosition: "center",
  },
  {
    n: "08",
    category: "Side hobby",
    title: "Pixel Drag",
    summary: "A hobby project: a 2D pixel-art drag racing game for Roblox. Launch on the green light, time your shifts, beat rivals and bosses, then tune your cars with new parts in the garage. In development, not released yet.",
    tags: ["Roblox Studio", "Luau", "In development"],
    href: "",
    tone: "from-orange-700 to-zinc-950",
    image: "/projects/pixel-drag.jpg",
    imageAlt: "Pixel Drag main menu: a grey pixel-art SUV in a garage under the Pixel Drag logo, with Race, Garage, Dealership, Crates and AFK Drive buttons.",
    imagePosition: "center top",
  },
];

// Only technologies that are real for Kervin: stated by him, or used in this site, Mind Bridge, ACUA, Gabay or Kape Lokal.
export type SkillKind = "frontend" | "backend" | "tools" | "game";

export const SKILL_COLORS: Record<SkillKind, string> = {
  frontend: "#3ddc84",
  backend: "#f5b942",
  tools: "#7c9cff",
  game: "#f27ba8",
};

export const skillRowAbove: { name: string; kind: SkillKind }[] = [
  { name: "React", kind: "frontend" },
  { name: "TypeScript", kind: "frontend" },
  { name: "JavaScript", kind: "frontend" },
  { name: "HTML5", kind: "frontend" },
  { name: "CSS", kind: "frontend" },
  { name: "Tailwind CSS", kind: "frontend" },
  { name: "Vite", kind: "frontend" },
  { name: "Next.js", kind: "frontend" },
  { name: "Electron", kind: "frontend" },
  { name: "GSAP", kind: "tools" },
  { name: "Framer", kind: "tools" },
  { name: "Framer Motion", kind: "tools" },
  { name: "Storybook", kind: "tools" },
  { name: "Vitest", kind: "tools" },
  { name: "Playwright", kind: "tools" },
  { name: "Recharts", kind: "tools" },
  { name: "MapLibre", kind: "tools" },
  { name: "Zod", kind: "tools" },
  { name: "Figma", kind: "game" },
  { name: "Canva", kind: "game" },
];

export const skillRowBelow: { name: string; kind: SkillKind }[] = [
  { name: "Node.js", kind: "backend" },
  { name: "Supabase", kind: "backend" },
  { name: "PostgreSQL", kind: "backend" },
  { name: "PostGIS", kind: "backend" },
  { name: "Firebase", kind: "backend" },
  { name: "Firestore", kind: "backend" },
  { name: "Cloud Functions", kind: "backend" },
  { name: "Nodemailer", kind: "backend" },
  { name: "Gemini API", kind: "game" },
  { name: "GCash", kind: "game" },
  { name: "Roblox Studio", kind: "game" },
  { name: "Lua", kind: "game" },
  { name: "Luau", kind: "game" },
  { name: "SQL", kind: "backend" },
  { name: "Cisco", kind: "tools" },
  { name: "Networking basics", kind: "tools" },
  { name: "Accessibility", kind: "tools" },
  { name: "Vercel", kind: "tools" },
  { name: "Git", kind: "tools" },
  { name: "GitHub Actions", kind: "tools" },
  { name: "GitHub", kind: "tools" },
];

/** Logos on the sphere: slug in BRAND_ICONS plus the label shown when it faces the viewer. */
export const sphereIcons = [
  { slug: "react", name: "React" },
  { slug: "typescript", name: "TypeScript" },
  { slug: "javascript", name: "JavaScript" },
  { slug: "html5", name: "HTML5" },
  { slug: "css", name: "CSS" },
  { slug: "tailwindcss", name: "Tailwind CSS" },
  { slug: "vite", name: "Vite" },
  { slug: "gsap", name: "GSAP" },
  { slug: "framer", name: "Framer" },
  { slug: "storybook", name: "Storybook" },
  { slug: "vitest", name: "Vitest" },
  { slug: "nodedotjs", name: "Node.js" },
  { slug: "supabase", name: "Supabase" },
  { slug: "firebase", name: "Firebase" },
  { slug: "vercel", name: "Vercel" },
  { slug: "git", name: "Git" },
  { slug: "github", name: "GitHub" },
  { slug: "robloxstudio", name: "Roblox Studio" },
  { slug: "cisco", name: "Cisco" },
  { slug: "lua", name: "Lua / Luau" },
  { slug: "figma", name: "Figma" },
];

/** Hardware and tools I use. The Gear section stays hidden until this list has entries. */
export const gear: GearItem[] = [
  { name: "ASUS TUF Gaming F15", category: "Laptop", note: "Where I build and test everything.", image: "/gear/asus-tuf-f15.webp", tag: "Daily driver", accent: "#f59e0b" },
  { name: "RK65", category: "Keyboard", note: "65% wireless board for coding.", image: "/gear/rk-rk65.webp", accent: "#3b82f6" },
  { name: "Skyloong SK61", category: "Keyboard", note: "Compact 60% with RGB.", image: "/gear/skyloong-sk61.webp", accent: "#ec4899" },
  { name: "Logitech G305", category: "Mouse", note: "Reliable wireless mouse.", image: "/gear/logitech-g305.webp", accent: "#10b981" },
  { name: "Attack Shark X6", category: "Mouse", note: "Ultralight wireless mouse.", image: "/gear/attack-shark-x6.webp", accent: "#14b8a6" },
  { name: "AOC Gaming 27G42E", category: "Monitor", note: "27 inch 180Hz IPS.", image: "/gear/aoc-27g42e.webp", accent: "#f43f5e" },
  { name: "AOC 27B30H3", category: "Monitor", note: "27 inch 120Hz IPS.", image: "/gear/aoc-27b30h3.webp", accent: "#8b5cf6" },
];

export const explore: { title: string; text: string; href: string; tone: string; newTab?: boolean }[] = [
  { title: "Resume", text: "Download my CV (PDF).", href: "/Kervin_Sarmiento_Resume.pdf", newTab: true, tone: "text-accent" },
  { title: "Links", text: "My GitHub and Instagram.", href: "https://github.com/IkariShinjiii", tone: "text-accent2" },
  { title: "Contact", text: "Say hello.", href: "#contact", tone: "text-accent" },
];

export const contact = {
  email: "kervinsarmiento2.0@gmail.com",
  github: "https://github.com/IkariShinjiii",
  instagram: "https://instagram.com/__oddyseus__",
};
