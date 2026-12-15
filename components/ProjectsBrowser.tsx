"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { demoSectors, projects } from "@/data/projects";
import { ui } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import { AppCard } from "./ProjectCard";
import { FilterChips } from "./FilterChips";

/** All projects with filters: All / Applications / Demo, and the sector for demos. */
export function ProjectsBrowser({ lang }: { lang: Lang }) {
  const t = ui[lang].projects;
  const [kind, setKind] = useState("all");
  const [sector, setSector] = useState("all");
  const apps = projects.filter((p) => p.tier !== "demo");
  const demos = projects.filter((p) => p.tier === "demo");
  const slugs = sector === "all" ? null : demoSectors.find((s) => s.id === sector)?.slugs;
  const list =
    kind === "apps" ? apps : kind === "demo" ? demos.filter((p) => !slugs || slugs.includes(p.slug)) : projects;

  return (
    <div>
      <div className="grid gap-4 border-y border-line py-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <FilterChips
            label={t.filterLabel}
            value={kind}
            onChange={(k) => {
              setKind(k);
              setSector("all");
            }}
            options={[
              { id: "all", label: t.all, n: projects.length },
              { id: "apps", label: t.apps, n: apps.length },
              { id: "demo", label: t.demo, n: demos.length },
            ]}
          />
          <p className="t-label text-muted" aria-live="polite">
            {t.count(list.length)}
          </p>
        </div>
        {kind === "demo" ? (
          <FilterChips
            label={t.demo}
            value={sector}
            onChange={setSector}
            options={[{ id: "all", label: t.all }, ...demoSectors.map((s) => ({ id: s.id, label: s.label[lang], n: s.slugs.length }))]}
          />
        ) : null}
      </div>

      {list.length === 0 ? (
        <p className="py-24 text-center text-lg text-muted">{t.empty}</p>
      ) : (
        <motion.ul layout className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <AppCard project={p} lang={lang} priority={i < 3} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
