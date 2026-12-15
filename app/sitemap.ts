import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { langs, paths, type Lang } from "@/lib/i18n";
import { absolute } from "@/lib/asset";

// /sitemap.xml with the three language versions of every page. Not linked from robots.txt
// while the site is noindex (see lib/seo.ts).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: ((l: Lang) => string)[] = [
    paths.home,
    paths.projects,
    ...projects.map((p) => (l: Lang) => paths.project(l, p.slug)),
    paths.imprint,
    paths.privacy,
  ];
  return pages.flatMap((page) =>
    langs.map((l) => ({
      url: absolute(page(l)),
      alternates: { languages: Object.fromEntries(langs.map((x) => [x, absolute(page(x))])) },
    })),
  );
}
