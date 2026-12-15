// Three languages: German (default, no prefix), English (/en/) and Romanian (/ro/).
// This file has no runtime imports, so scripts (CV, checks) can load it with plain Node.
export type Lang = "de" | "en" | "ro";
export const langs: Lang[] = ["de", "en", "ro"];
export const defaultLang: Lang = "de";

/** A piece of text in all three languages. A missing language is a type error. */
export type L = { de: string; en: string; ro: string };
/** A list of texts in all three languages. */
export type LList = { de: string[]; en: string[]; ro: string[] };

export const htmlLang: Record<Lang, string> = { de: "de", en: "en", ro: "ro" };
export const locale: Record<Lang, string> = { de: "de_DE", en: "en_US", ro: "ro_RO" };
export const langName: Record<Lang, string> = { de: "Deutsch", en: "English", ro: "Română" };

const prefix: Record<Lang, string> = { de: "/", en: "/en/", ro: "/ro/" };

/** Localized path segments. Keys are the page ids used across the site. */
const seg = {
  projects: { de: "projekte", en: "projects", ro: "proiecte" },
  imprint: { de: "impressum", en: "legal-notice", ro: "impressum" },
  privacy: { de: "datenschutz", en: "privacy", ro: "confidentialitate" },
} satisfies Record<string, Record<Lang, string>>;
export type PageId = "home" | keyof typeof seg;

/** URL builders (without the base path), so every link points to the right language version. */
export const paths = {
  home: (lang: Lang) => prefix[lang],
  projects: (lang: Lang) => `${prefix[lang]}${seg.projects[lang]}/`,
  project: (lang: Lang, slug: string) => `${prefix[lang]}${seg.projects[lang]}/${slug}/`,
  imprint: (lang: Lang) => `${prefix[lang]}${seg.imprint[lang]}/`,
  privacy: (lang: Lang) => `${prefix[lang]}${seg.privacy[lang]}/`,
  section: (lang: Lang, id: string) => `${prefix[lang]}#${id}`,
};

/** Language of a path (without the base path). */
export function langOf(pathname: string): Lang {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  if (pathname === "/ro" || pathname.startsWith("/ro/")) return "ro";
  return "de";
}

/** The same page in another language (used by the DE / EN / RO switch). Keeps the #hash out. */
export function switchLangPath(pathname: string, to: Lang): string {
  let p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const from = langOf(p);
  if (from !== "de") p = p.slice(3); // drop "/en" or "/ro"
  const parts = p.split("/").filter(Boolean);
  if (parts.length) {
    const key = (Object.keys(seg) as (keyof typeof seg)[]).find((k) => seg[k][from] === parts[0]);
    if (key) parts[0] = seg[key][to];
  }
  const rest = parts.length ? `${parts.join("/")}/` : "";
  return `${prefix[to]}${rest}`;
}
