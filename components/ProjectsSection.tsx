import Link from "next/link";
import { appProjects, featuredProjects, projects } from "@/data/projects";
import { ui } from "@/data/ui";
import { paths, type Lang } from "@/lib/i18n";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";
import { AppCard, StoryCard } from "./ProjectCard";
import { DemoGrid } from "./DemoGrid";
import { Arrow } from "./Arrow";

/** 9 · Projekte: 4 big stories, then the other apps, then the demo websites. */
export function ProjectsSection({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="container-x scroll-mt-20 py-16 sm:py-24">
      <SectionHead index="08" kicker={t.kicker} title={t.title} id="projects-title" aside={<p className="t-lead max-w-[60ch] text-ink-2">{t.lead}</p>} />

      <div className="mt-16 grid gap-24 sm:mt-20 md:gap-32">
        {featuredProjects.map((p, i) => (
          <Reveal key={p.slug}>
            <StoryCard project={p} lang={lang} index={i} />
          </Reveal>
        ))}
      </div>

      <div className="mt-28 sm:mt-36">
        <h3 className="t-label flex items-center gap-3 text-muted">
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          {t.apps}
        </h3>
        <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {appProjects.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 4) * 0.05}>
              <AppCard project={p} lang={lang} />
            </Reveal>
          ))}
        </ul>
      </div>

      <div className="mt-24 sm:mt-32">
        <h3 className="t-label flex items-center gap-3 text-muted">
          <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
          {t.demos}
        </h3>
        <p className="mt-3 max-w-[60ch] text-ink-2">{t.demosLead}</p>
        <div className="mt-6">
          <DemoGrid lang={lang} />
        </div>
      </div>

      <Reveal className="mt-16 flex justify-center">
        <Link href={paths.projects(lang)} className="btn btn-primary !min-h-14 !px-8 text-base">
          {t.all} ({projects.length}) <Arrow />
        </Link>
      </Reveal>
    </section>
  );
}
