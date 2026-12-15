"use client";

import { useState } from "react";
import { demoProjects, demoSectors } from "@/data/projects";
import { ui } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import { DemoCard } from "./ProjectCard";
import { FilterChips } from "./FilterChips";

/** Compact grid of the demo websites with a sector filter. */
export function DemoGrid({ lang }: { lang: Lang }) {
  const t = ui[lang].projects;
  const [sector, setSector] = useState<string>("all");
  const options = [
    { id: "all", label: t.all, n: demoProjects.length },
    ...demoSectors.map((s) => ({ id: s.id, label: s.label[lang], n: s.slugs.length })),
  ];
  const slugs = sector === "all" ? null : demoSectors.find((s) => s.id === sector)?.slugs;
  const list = demoProjects.filter((p) => !slugs || slugs.includes(p.slug));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <FilterChips label={t.filterLabel} options={options} value={sector} onChange={setSector} />
        <p className="t-label text-muted" aria-live="polite">
          {t.count(list.length)}
        </p>
      </div>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <DemoCard project={p} lang={lang} />
          </li>
        ))}
      </ul>
    </div>
  );
}
