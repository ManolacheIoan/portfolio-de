import { profile } from "@/data/profile";
import { ui } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { Arrow } from "./Arrow";

/** Which CV is the main one for a page language. There is no Romanian CV: /ro/ leads with German. */
export const mainCv = (lang: Lang) => (lang === "en" ? "en" : "de");

export function cvHref(which: "de" | "en") {
  return asset(profile.cv[which]);
}

/** Main CV button plus a small link to the other language. */
export function CvLinks({ lang, buttonClass = "btn btn-ghost" }: { lang: Lang; buttonClass?: string }) {
  const t = ui[lang];
  const main = mainCv(lang);
  const other = main === "de" ? "en" : "de";
  return (
    <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-2">
      <a href={cvHref(main)} download className={buttonClass} title={main === "de" ? t.cvDe : t.cvEn}>
        {t.cv} <Arrow dir="s" className="h-3.5 w-3.5" />
      </a>
      <a href={cvHref(other)} download className="link-u t-label inline-flex min-h-11 items-center gap-1.5 text-ink-2">
        {other === "de" ? t.cvDe : t.cvEn}
      </a>
    </span>
  );
}
