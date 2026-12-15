"use client";

import Link from "next/link";
import { ViewTransition, useRef, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { Project } from "@/data/projects";
import { techName } from "@/data/tech";
import { ui } from "@/data/ui";
import { paths, type Lang } from "@/lib/i18n";
import { Shot } from "./Shot";
import { Diagram } from "./Diagram";
import { Arrow } from "./Arrow";

/** Screenshot (or diagram) with the shared-element name used by the page transition. */
export function ProjectMedia({ project, lang, priority, sizes, compact }: { project: Project; lang: Lang; priority?: boolean; sizes?: string; compact?: boolean }) {
  return (
    <ViewTransition name={`shot-${project.slug}`} share="morph" default="none">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {project.image ? (
          <Shot name={project.image} alt={ui[lang].projects.shotAlt(project.name)} priority={priority} sizes={sizes} className="card-img" />
        ) : (
          <Diagram lang={lang} compact={compact} />
        )}
      </div>
    </ViewTransition>
  );
}

export function KindBadge({ project, lang }: { project: Project; lang: Lang }) {
  const t = ui[lang].projects;
  return project.tier === "demo" ? (
    <span className="t-label inline-flex items-center gap-1.5 rounded-full border border-line-strong px-2.5 py-1 text-[0.65rem] text-muted">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full border border-current" />
      {t.demoBadge}
    </span>
  ) : (
    <span className="t-label inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[0.65rem] text-on-accent">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {t.appBadge}
    </span>
  );
}

export function TechList({ project, lang, max = 6 }: { project: Project; lang: Lang; max?: number }) {
  const list = project.tech.filter((id) => id !== "react" || !project.tech.includes("nextjs"));
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-muted" aria-label={ui[lang].project.stack}>
      {list.slice(0, max).map((id) => (
        <li key={id} className="font-mono text-[0.76rem]">
          {techName(id, lang)}
        </li>
      ))}
      {list.length > max ? <li className="font-mono text-[0.76rem]">+{list.length - max}</li> : null}
    </ul>
  );
}

/** Media frame that tilts toward the pointer on desktop (off with reduced motion and on touch). */
function TiltMedia({ project, lang, priority, sizes }: { project: Project; lang: Lang; priority?: boolean; sizes: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useTransform(useSpring(px, { stiffness: 150, damping: 18 }), [0, 1], [-4, 4]);
  const rotateX = useTransform(useSpring(py, { stiffness: 150, damping: 18 }), [0, 1], [3, -3]);
  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  return (
    <div className="[perspective:1200px]">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="card-media relative overflow-hidden rounded-[1.1rem] border border-line bg-surface shadow-[var(--shadow)]"
      >
        <ProjectMedia project={project} lang={lang} priority={priority} sizes={sizes} />
        <div aria-hidden="true" className="card-sheen pointer-events-none absolute inset-0" />
      </motion.div>
    </div>
  );
}

/** Big block on the home page: screenshot + problem / what I did / what I learned. */
export function StoryCard({ project, lang, index }: { project: Project; lang: Lang; index: number }) {
  const t = ui[lang].sections.projects;
  const href = paths.project(lang, project.slug);
  const even = index % 2 === 0;
  const story = project.story!;
  return (
    <article className="project-card grid gap-8 md:grid-cols-12 md:items-start md:gap-12">
      <Link href={href} tabIndex={-1} aria-hidden="true" className={`block md:col-span-7 md:sticky md:top-28 ${even ? "" : "md:order-2"}`}>
        <TiltMedia project={project} lang={lang} sizes="(min-width: 1024px) 56vw, 100vw" />
      </Link>
      <div className={`md:col-span-5 ${even ? "" : "md:order-1"}`}>
        <p className="t-label flex items-center gap-3 text-muted">
          <span className="text-accent-fg">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
          {project.status[lang]}
        </p>
        <h3 className="t-h3 mt-4 text-[clamp(2rem,4vw,3.4rem)]">
          <Link href={href} className="link-u">
            {project.name}
          </Link>
        </h3>
        <p className="t-lead mt-3 text-ink-2">{project.tagline[lang]}</p>
        <dl className="mt-7 grid gap-5 border-l border-line pl-5">
          {(
            [
              ["problem", t.problem],
              ["did", t.did],
              ["learned", t.learned],
            ] as const
          ).map(([k, label]) => (
            <div key={k} className="relative">
              <span aria-hidden="true" className="absolute -left-[25px] top-1.5 h-[9px] w-[9px] rounded-full border-2 border-accent bg-bg" />
              <dt className="t-label text-accent-fg">{label}</dt>
              <dd className="mt-1.5">{story[k][lang]}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7">
          <TechList project={project} lang={lang} />
        </div>
        <Link href={href} className="btn btn-ghost mt-8">
          {t.view} <Arrow />
        </Link>
      </div>
    </article>
  );
}

/** Card for the other applications and the projects page. */
export function AppCard({ project, lang, priority = false }: { project: Project; lang: Lang; priority?: boolean }) {
  const href = paths.project(lang, project.slug);
  return (
    <article className="project-card group relative flex h-full flex-col">
      <div className="card-media relative overflow-hidden rounded-[1.1rem] border border-line bg-surface">
        <ProjectMedia project={project} lang={lang} priority={priority} compact sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="t-h3 text-2xl">
          <Link href={href} className="after:absolute after:inset-0 after:z-20 after:content-['']">
            {project.name}
          </Link>
        </h3>
        <span
          aria-hidden="true"
          className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong transition duration-500 group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
        >
          <Arrow className="h-3.5 w-3.5" />
        </span>
      </div>
      <p className="mt-2 text-ink-2">{project.tagline[lang]}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
        <KindBadge project={project} lang={lang} />
        <TechList project={project} lang={lang} max={4} />
      </div>
    </article>
  );
}

/** Compact row for the demo websites. */
export function DemoCard({ project, lang }: { project: Project; lang: Lang }) {
  const href = paths.project(lang, project.slug);
  return (
    <article className="group relative flex items-center gap-4 rounded-2xl border border-line p-3 pr-4 transition hover:border-line-strong">
      <div className="w-28 shrink-0 overflow-hidden rounded-lg border border-line sm:w-32">
        <ProjectMedia project={project} lang={lang} compact sizes="8rem" />
      </div>
      <div className="min-w-0">
        <p className="t-label text-[0.62rem] text-muted">Demo</p>
        <h3 className="mt-1 font-display text-lg font-semibold leading-tight tracking-[-0.02em]">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {project.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-ink-2">{project.tagline[lang]}</p>
      </div>
    </article>
  );
}
