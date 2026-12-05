export type ProjectCategory = "Full-Stack" | "Frontend" | "Systems & CLI";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: "Aashi",
  handle: "aashi.dev",
  role: "Software Engineer & Full-Stack Developer",
  availability: "Open to full-time roles & select collaborations",
  headline: "I build fast, resilient web applications and developer tools.",
  intro:
    "I focus on TypeScript, React, Next.js, and backend systems—turning ambiguous product requirements into clean interfaces, predictable APIs, and maintainable architectures.",
  location: "India · Remote-friendly",
  email: "hello@aashi.dev",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "X / Twitter", href: "https://x.com" },
  ],
};

export const ABOUT_HIGHLIGHTS = [
  {
    label: "Core Focus",
    value: "Full-Stack Web",
    detail: "End-to-end delivery from database schema and API design to accessible UI.",
  },
  {
    label: "Performance",
    value: "Static & Edge First",
    detail: "Lean client bundles, fast Time-to-First-Byte, and predictable caching.",
  },
  {
    label: "Craft",
    value: "Type-Safe Systems",
    detail: "Strict TypeScript contracts, automated tests, and clean component boundaries.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "pulseboard",
    title: "PulseBoard Analytics",
    category: "Full-Stack",
    year: "2026",
    summary:
      "Lightweight product telemetry and funnel dashboard designed for SaaS teams with sub-second query filtering.",
    architecture:
      "Event ingestion pipeline backed by partitioned PostgreSQL tables, materialized rollups, and a React Server/Client split dashboard.",
    highlights: [
      "Reduced dashboard payload size by 58% through aggregated query endpoints",
      "Built keyboard-accessible date-range and cohort filters",
      "Added CSV export and shareable read-only snapshot links",
    ],
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "craftui",
    title: "CraftUI Kit",
    category: "Frontend",
    year: "2025",
    summary:
      "Accessible, zero-runtime-bloat UI primitives and documentation site built with WAI-ARIA keyboard patterns.",
    architecture:
      "Composable headless hooks paired with CSS-variable design tokens and automated visual/a11y regression checks.",
    highlights: [
      "Full keyboard navigation across dialogs, comboboxes, and tabs",
      "Zero external CSS-in-JS runtime overhead",
      "Interactive live playground with copyable TSX snippets",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Playwright"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "envguard",
    title: "EnvGuard CLI",
    category: "Systems & CLI",
    year: "2025",
    summary:
      "Fast CLI tool that validates `.env` files against typed schemas in CI before broken configs hit production.",
    architecture:
      "Zero-dependency Node.js/TypeScript parser with deterministic diffing, secret masking, and GitHub Actions annotations.",
    highlights: [
      "Catches missing keys, invalid URLs, and type mismatches in <50ms",
      "Outputs machine-readable JSON and human-friendly terminal diffs",
      "Supports monorepo workspace inheritance",
    ],
    stack: ["Node.js", "TypeScript", "CLI", "GitHub Actions"],
    repoUrl: "https://github.com",
  },
  {
    id: "notevault",
    title: "NoteVault Sync",
    category: "Full-Stack",
    year: "2024",
    summary:
      "Local-first markdown workspace with offline editing, full-text search, and conflict-free background sync.",
    architecture:
      "IndexedDB client cache paired with delta sync endpoints and fuzzy client-side search indexing.",
    highlights: [
      "Instant cold start from local browser storage",
      "Markdown preview with keyboard command palette",
      "Clean export to static HTML or plain markdown bundles",
    ],
    stack: ["Next.js", "IndexedDB", "TypeScript", "REST API"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Product Engineering Team",
    period: "2024 — Present",
    location: "Remote",
    summary:
      "Owning customer-facing web applications, internal developer tooling, and API performance improvements.",
    achievements: [
      "Led migration of core dashboard routes to strict TypeScript and modular React components.",
      "Cut median page load latency by optimizing bundle splitting and caching headers.",
      "Partnered with design to standardize accessible form and table patterns across the app.",
    ],
    stack: ["TypeScript", "Next.js", "React", "Node.js", "PostgreSQL"],
  },
  {
    role: "Frontend Developer",
    company: "Digital Studio",
    period: "2023 — 2024",
    location: "Hybrid",
    summary:
      "Built marketing sites, interactive product demos, and static web experiences for early-stage startups.",
    achievements: [
      "Shipped 6 responsive static-exported sites with strong Lighthouse performance and SEO scores.",
      "Created reusable animation and layout primitives with clean CSS and minimal JS.",
    ],
    stack: ["React", "Next.js", "Tailwind CSS", "CSS Grid"],
  },
  {
    role: "Open Source & Personal Projects",
    company: "Independent",
    period: "2022 — Present",
    location: "GitHub",
    summary:
      "Exploring developer productivity CLIs, web performance optimization, and clean UI architecture.",
    achievements: [
      "Maintained starter templates and lightweight utilities for TypeScript web projects.",
      "Documented practical patterns around static generation, accessibility, and testing.",
    ],
    stack: ["TypeScript", "Git", "Linux", "Docker"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript (ES2024)", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    label: "Frontend & UI",
    items: ["React 19", "Next.js", "Tailwind CSS", "Accessible HTML/ARIA", "Responsive Design"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "REST APIs", "PostgreSQL", "Redis", "Auth & Caching"],
  },
  {
    label: "Tooling & Workflow",
    items: ["Git & GitHub", "GitHub Actions CI", "Docker", "Playwright", "ESLint"],
  },
];
