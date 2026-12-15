import type { L, Lang } from "../lib/i18n";

/**
 * Technologies used in the projects. `id` is what projects reference in data/projects.ts.
 * `icon` is a Simple Icons name or one of the built-in ones in components/TechIcon.tsx.
 * `label` only where the name changes with the language.
 */
export type Tech = { id: string; name: string; icon: string; label?: L };

export const allTech: Tech[] = [
  { id: "python", name: "Python", icon: "python" },
  { id: "fastapi", name: "FastAPI", icon: "fastapi" },
  { id: "postgresql", name: "PostgreSQL", icon: "postgresql" },
  { id: "sqlalchemy", name: "SQLAlchemy", icon: "sqlalchemy" },
  { id: "redis", name: "Redis", icon: "redis" },
  { id: "rest", name: "REST API", icon: "code" },
  { id: "typescript", name: "TypeScript", icon: "typescript" },
  { id: "nextjs", name: "Next.js", icon: "nextdotjs" },
  { id: "react", name: "React", icon: "react" },
  { id: "tailwind", name: "Tailwind CSS", icon: "tailwindcss" },
  { id: "motion", name: "Framer Motion", icon: "framer" },
  { id: "html", name: "HTML", icon: "html5" },
  { id: "css", name: "CSS", icon: "css" },
  { id: "javascript", name: "JavaScript", icon: "javascript" },
  { id: "reactnative", name: "React Native", icon: "react" },
  { id: "expo", name: "Expo", icon: "expo" },
  { id: "firebase", name: "Firebase", icon: "firebase" },
  { id: "docker", name: "Docker / Compose", icon: "docker" },
  { id: "pytest", name: "pytest", icon: "pytest" },
  { id: "vitest", name: "Vitest", icon: "vitest" },
  { id: "playwright", name: "Playwright", icon: "check" },
  { id: "githubactions", name: "GitHub Actions", icon: "githubactions" },
  { id: "caddy", name: "Caddy", icon: "caddy" },
  { id: "prometheus", name: "Prometheus", icon: "prometheus" },
  { id: "grafana", name: "Grafana", icon: "grafana" },
  { id: "pwa", name: "PWA", icon: "pwa" },
  { id: "claude", name: "Claude API (KI)", icon: "claude", label: { de: "Claude API (KI)", en: "Claude API (AI)", ro: "Claude API (AI)" } },
  { id: "seo", name: "SEO", icon: "search" },
  { id: "a11y", name: "Barrierefreiheit", icon: "a11y", label: { de: "Barrierefreiheit (axe)", en: "Accessibility (axe)", ro: "Accesibilitate (axe)" } },
];

export const techById = Object.fromEntries(allTech.map((t) => [t.id, t])) as Record<string, Tech>;

/** Display name of a technology in the given language. */
export const techName = (id: string, lang: Lang) => techById[id]?.label?.[lang] ?? techById[id]?.name ?? id;
