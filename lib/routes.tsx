import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectBySlug, projects } from "@/data/projects";
import { ui } from "@/data/ui";
import { langs, paths, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { HomePage } from "@/components/HomePage";
import { ProjectsPage } from "@/components/ProjectsPage";
import { ProjectPage } from "@/components/ProjectPage";
import { LegalPage } from "@/components/LegalPage";

// The route files in app/(de), app/(en)/en and app/(ro)/ro are one-liners that call these.

const urls = (fn: (l: Lang) => string) => Object.fromEntries(langs.map((l) => [l, fn(l)])) as Record<Lang, string>;

export const home = (lang: Lang) => ({
  metadata: pageMetadata(lang, {
    title: ui[lang].meta.homeTitle,
    absoluteTitle: true,
    description: ui[lang].meta.homeDescription,
    urls: urls(paths.home),
  }) satisfies Metadata,
  Page: () => <HomePage lang={lang} />,
});

export const projectsIndex = (lang: Lang) => ({
  metadata: pageMetadata(lang, {
    title: ui[lang].meta.projectsTitle,
    description: ui[lang].meta.projectsDescription,
    urls: urls(paths.projects),
  }) satisfies Metadata,
  Page: () => <ProjectsPage lang={lang} />,
});

type SlugProps = { params: Promise<{ slug: string }> };

export const projectDetail = (lang: Lang) => ({
  generateStaticParams: () => projects.map((p) => ({ slug: p.slug })),
  generateMetadata: async ({ params }: SlugProps): Promise<Metadata> => {
    const { slug } = await params;
    const p = projectBySlug(slug);
    if (!p) return {};
    return pageMetadata(lang, { title: p.name, description: p.tagline[lang], urls: urls((l) => paths.project(l, slug)) });
  },
  Page: async ({ params }: SlugProps) => {
    const { slug } = await params;
    const project = projectBySlug(slug);
    if (!project) notFound();
    return <ProjectPage project={project} lang={lang} />;
  },
});

export const legal = (lang: Lang, kind: "imprint" | "privacy") => ({
  metadata: pageMetadata(lang, {
    title: kind === "imprint" ? ui[lang].legal.imprintTitle : ui[lang].legal.privacyTitle,
    description: kind === "imprint" ? ui[lang].meta.imprintDescription : ui[lang].meta.privacyDescription,
    urls: urls(paths[kind]),
  }) satisfies Metadata,
  Page: () => <LegalPage lang={lang} kind={kind} />,
});
