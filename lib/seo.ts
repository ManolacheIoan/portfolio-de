import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { ui } from "@/data/ui";
import { langs, locale, type Lang } from "@/lib/i18n";
import { absolute, asset } from "@/lib/asset";

export const themeColor = [
  { media: "(prefers-color-scheme: light)", color: "#eef1f2" },
  { media: "(prefers-color-scheme: dark)", color: "#0d1316" },
];

/**
 * noindex for now: the site is not meant to be found in search engines until the owner decides.
 * Flip INDEXING to true to allow it (robots.txt already allows crawling, so the tag is seen).
 */
export const INDEXING = false;

const ogImage = (lang: Lang) => ({ url: absolute(`/og-${lang}.png`), width: 1200, height: 630, alt: ui[lang].meta.homeTitle });

/** Shared metadata for a whole language. Pages add their own title/description/alternates. */
export function baseMetadata(lang: Lang): Metadata {
  return {
    title: { default: ui[lang].meta.homeTitle, template: `%s · ${profile.name}` },
    description: ui[lang].meta.homeDescription,
    applicationName: profile.name,
    authors: [{ name: profile.name }],
    creator: profile.name,
    robots: INDEXING ? { index: true, follow: true } : { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: locale[lang],
      alternateLocale: langs.filter((l) => l !== lang).map((l) => locale[l]),
      images: [ogImage(lang)],
    },
    twitter: { card: "summary_large_image", images: [ogImage(lang).url] },
    icons: { icon: [{ url: asset("/icon.svg"), type: "image/svg+xml" }] },
  };
}

/** Title, description and language alternates for one page. `urls` = the page's path in each language. */
export function pageMetadata(
  lang: Lang,
  opts: { title?: string; absoluteTitle?: boolean; description?: string; urls: Record<Lang, string> },
): Metadata {
  const url = absolute(opts.urls[lang]);
  const title = opts.title ? (opts.absoluteTitle ? { absolute: opts.title } : opts.title) : undefined;
  return {
    ...(title ? { title } : {}),
    ...(opts.description ? { description: opts.description } : {}),
    alternates: {
      canonical: url,
      languages: {
        de: absolute(opts.urls.de),
        en: absolute(opts.urls.en),
        ro: absolute(opts.urls.ro),
        "x-default": absolute(opts.urls.de),
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: profile.name,
      locale: locale[lang],
      alternateLocale: langs.filter((l) => l !== lang).map((l) => locale[l]),
      ...(opts.title ? { title: opts.title } : {}),
      ...(opts.description ? { description: opts.description } : {}),
      images: [ogImage(lang)],
    },
  };
}
