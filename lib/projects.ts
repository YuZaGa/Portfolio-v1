export interface Project {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  blogUrl?: string;
  npmUrl?: string;
  hero?: boolean;
  coverImage?: string;
  category: string[];
  highlights: string[];
}

export const projects: Project[] = [
  {
    title: "LockedIn",
    description: "An attention operating system that turns every focus session, escape, and resisted urge into an event timeline, then gamifies deep work with XP, streaks, and a reward vault that only pays out on real milestones.",
    tech: ["Next.js", "TypeScript", "Zustand", "Supabase", "PWA"],
    githubUrl: "https://github.com/YuZaGa/LockedIn",
    liveUrl: "https://www.getlockedin.work/",
    blogUrl: "/blog/lockedin-attention-operating-system",
    // hero: false,
    coverImage: "/images/lockedin-cover.png",
    category: ["Web App", "Productivity"],
    highlights: [
      "Event-driven timeline engine where focus sessions, escapes, curiosities, and brain states form one searchable stream",
      "XP and level economy that rewards discipline and recovery speed, not just raw hours",
      "Reward vault permission engine, real-world treats unlock only when objective milestones are hit",
      "Always-on-top floating Mini-HUD that keeps your timer visible over your IDE",
      "Ambient focus workspace with soundscape mixer, animated backgrounds, and a quote engine",
    ],
  },
  {
    title: "Aerion",
    description: "An offline-first Android cycling cockpit and aerobic training companion that streams live heart rate from a three-year-old Redmi Watch 2 Lite over BLE, logs everything to local SQLite, and labels every estimate honestly. The ESP32 smart-bike sensor build is planned as the hardware finale.",
    tech: ["Kotlin", "Jetpack Compose", "Android", "BLE", "SQLite", "LightGBM"],
    githubUrl: "https://github.com/YuZaGa/Aerion",
    blogUrl: "/blog/aerion-part-1-getting-heart-rate-from-a-20-dollar-watch",
    coverImage: "/images/aerion/cover.png",
    category: ["Android", "Health Tech", "Local-First"],
    highlights: [
      "Continuous 1 Hz heart rate stream from a Redmi Watch 2 Lite over the Xiaomi V1 BLE protocol, with auth handshake and live zone coaching",
      "Ride cockpit with target HR gauge, laps, HR trace, resistance shift coaching, dark OpenStreetMap tiles, and multi-GPX routes",
      "Crash-safe session checkpointing with atomic snapshot saves so an Android process kill does not lose an in-progress ride",
      "Local-only SQLite storage with no accounts, cloud backend, or analytics, plus FIT/CSV export and versioned JSON backup/restore",
      "On-device Aerion Sleep v1.2 staging model: compact boosted trees over 127 features, Viterbi decoding, a 388 KB pure-Kotlin asset, and heuristic fallback",
      "Measured vs. estimated metrics clearly separated across Karvonen zones, cardiac drift, TRIMP, aerobic efficiency, and weekly training load",
    ],
  },
  {
    title: "CipherWallet",
    description: "An offline, local-only Android card vault built with Kotlin and Jetpack Compose. It has no internet permission, uses fail-closed SQLCipher storage with an Argon2id-wrapped 256-bit key, supports optional biometric unlock, encrypted .cwv backups, and a full decoy vault flow. Still a personal project and not third-party audited.",
    tech: ["Kotlin", "Jetpack Compose", "Android", "SQLCipher", "Argon2id", "Android Keystore"],
    githubUrl: "https://github.com/YuZaGa/CipherWallet",
    blogUrl: "/blog/cipherwallet-card-vault-without-internet",
    coverImage: "/images/cipherwallet/cover.png",
    category: ["Android", "Security", "Local-First"],
    highlights: [
      "No network surface: no INTERNET permission, cleartext traffic disabled, cloud backup and device transfer excluded, and no networking or analytics dependencies",
      "Fail-closed SQLCipher vault checks PRAGMA cipher_version and rejects plaintext SQLite files on every open, with a 256-bit key wrapped by Argon2id and AES-256-GCM",
      "Real decoy vault with a separate encrypted database, key, preferences, and Keystore alias, cross-slot PIN collision blocking, disabled real-vault biometrics, and isolated wipe",
      "PIN lockout schedule persisted across restarts and shared across slots, plus optional BIOMETRIC_STRONG Keystore unlock with StrongBox and per-use CryptoObject",
      "Version 3 encrypted .cwv backups use Argon2id plus AES-256-GCM with authenticated KDF parameters, a 12-character minimum password, a 4 MiB cap, and legacy v2 restore support",
      "Hardened UX and test coverage: FLAG_SECURE, background privacy shield, configurable auto-lock, sensitive clipboard auto-clear, real card/record validation, 29 JVM tests, 6 instrumented tests, threat model, and CI",
    ],
  },
  {
    title: "ExamVault",
    description: "An offline-first exam simulation engine and cognitive practice PWA that transforms 10+ years of raw past exam papers into instant micro-drills, mistake decay tracking, real-time unit health telemetry, and 1:1 authentic CBT mock simulations.",
    tech: ["React", "TypeScript", "Vite", "PWA", "Supabase REST"],
    githubUrl: "https://github.com/YuZaGa/ExamVault",
    liveUrl: "https://examquestionvault.vercel.app/",
    blogUrl: "/blog/how-i-analyzed-a-decade-of-exam-papers-with-ai-and-built-a-better-way-to-practice",
    coverImage: "/images/examvault-cover.png",
    category: ["Web App", "EdTech", "PWA"],
    highlights: [
      "Offline-first client architecture bundling thousands of unit-wise questions for instant offline querying with zero loading spinners",
      "Dynamic Commute Drills designed for high-velocity 10-minute active recall bursts on mobile devices",
      "Mistake Vault with memory decay tracking that forces mastery before releasing missed questions",
      "Unit Health Telemetry visualizing knowledge degradation across 20 syllabus domains via a leaky-bucket model",
      "Pixel-perfect 1:1 replica of the official NTA Computer-Based Test (CBT) interface and palette",
      "Closed-loop question QA system: Instant client-side exclusion with admin verification and silent auto-restoration",
    ],
  },
  {
    title: "LoopBack AI",
    description: "A fully private, local-first browser extension and Node.js bridge that automates repetitive job application data entry using local GGUF models, with a human-in-the-loop verification system and Notion sync.",
    tech: ["Chrome Extension", "JavaScript", "Node.js", "Express", "Notion API"],
    githubUrl: "https://github.com/YuZaGa/LoopBackAI",
    category: ["Browser Extension", "Automation", "AI"],
    highlights: [
      "Fast-Track filter instantly fills Name, Email, Phone, and LinkedIn via regex matchers",
      "Local AI field analysis using GGUF models for privacy-preserving form prediction",
      "Human-in-the-loop review system with popup staging drawer before live DOM injection",
      "Event spoofing and visual file drop-zone highlights for React/Vue compatibility",
      "Direct Notion database sync via local secure bridge with dynamic schema adapter",
      "100% local data processing with zero API inference costs and complete privacy",
    ],
  },
  {
    title: "AdminForge",
    npmUrl: "https://www.npmjs.com/package/adminforge",
    coverImage: "/images/adminforge-cover.png",
    description: "A developer-first, schema-driven CMS framework with a built-in admin panel, RBAC, REST API, and AI orchestration layer — like Django Admin for Next.js.",
    tech: ["Next.js", "Prisma", "NextAuth", "Turborepo", "TypeScript", "Tiptap"],
    githubUrl: "https://github.com/YuZaGa/AdminForge",
    category: ["Full Stack", "CMS", "Framework"],
    highlights: [
      "Schema-driven admin panel with auto-generated CRUD UI from collection definitions",
      "Role-based access control at collection and field level",
      "AI orchestration layer with scoped JWT tokens and MCP server for LLM agents",
      "Auto-generated REST API with validation, search, and pagination",
      "Monorepo architecture with Turborepo, pnpm workspaces, and automated Changesets releases",
    ],
  },
  {
    title: "TeacherTransfer",
    coverImage: "/images/teachertransfer-cover.png",
    description: "A peer-to-peer platform for Bihar government school teachers to find mutual transfer matches using location-based matching, interactive maps, and subject/school-type filtering.",
    tech: ["Spring Boot", "Next.js", "PostgreSQL", "TypeScript", "Docker", "Leaflet"],
    githubUrl: "https://github.com/YuZaGa/TeacherTransfer",
    liveUrl: "https://teachertransfer.vercel.app/",
    category: ["Full Stack", "Web App"],
    highlights: [
      "Location-based matching using geohash + Haversine distance for district/block-level swaps",
      "Mutual transfer algorithm with filtering by subject and school type",
      "Interactive Leaflet map for visual exploration of potential matches across Bihar",
      "Full-stack Docker deployment with Nginx reverse proxy, rate limiting, and SSL",
      "Email notifications and OTP-based authentication with SMS delivery",
    ],
  },
  {
    title: "Tripply",
    coverImage: "/images/tripply-cover.png",
    description: "AI-powered itinerary web application that generates personalized travel plans using context-aware data retrieval with Gemini API and Google Places API for location insights.",
    tech: ["React.js", "Firebase", "Gemini API", "Google Places API", "Tailwind CSS", "Shadcn"],
    githubUrl: "https://github.com/YuZaGa/Tripply",
    liveUrl: "https://tripply-five.vercel.app",
    category: ["Full Stack", "AI", "Travel"],
    highlights: [
      "Implemented context-aware data retrieval with Gemini API for intelligent trip planning",
      "Integrated Google Places API for real-time location insights and recommendations",
      "Built responsive modular frontend with Tailwind CSS and Shadcn components",
      "Implemented real-time data storage and synchronization with Firebase",
      "Designed intuitive user interface for seamless trip planning experience",
    ],
  },
  {
    title: "Elect-ron",
    description: "A Django based enhanced web application developed for college students to cast their votes securely anywhere using browsers. Features OTP login, bulk user import, and avoids bogus voting.",
    tech: ["Django", "Python", "SQLite"],
    githubUrl: "https://github.com/YuZaGa/E-Vote-Django",
    category: ["Full Stack", "Web App"],
    highlights: [
      "Poll CRUD Functionalities",
      "Bulk import eligible users through external files",
      "OTP Login for 2-factor authentication",
      "Option to display results to all or only admin",
      "Secure user login and verification system",
    ],
  },
];

const featuredProjectTitles = [
  "LockedIn",
  "Aerion",
  "CipherWallet",
  "ExamVault",
  "AdminForge",
  "Tripply",
];

export const featuredProjects: Project[] = featuredProjectTitles
  .map((title) => projects.find((project) => project.title === title))
  .filter((project): project is Project => Boolean(project));
