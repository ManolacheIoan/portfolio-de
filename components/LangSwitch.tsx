"use client";

import { usePathname } from "next/navigation";
import { ui } from "@/data/ui";
import { langName, langs, switchLangPath, type Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";

/** DE / EN / RO. Always visible (also on phones); keeps the current page. */
export function LangSwitch({ lang, className = "" }: { lang: Lang; className?: string }) {
  const pathname = usePathname() || "/";
  return (
    <nav aria-label={ui[lang].langLabel} className={className}>
      <ul className="flex items-center rounded-full border border-line p-0.5">
        {langs.map((l) => {
          const current = l === lang;
          return (
            <li key={l}>
              <a
                href={asset(switchLangPath(pathname, l))}
                hrefLang={l}
                lang={l}
                aria-current={current ? "true" : undefined}
                aria-label={`${l.toUpperCase()}, ${langName[l]}`}
                title={ui[lang].langTo[l]}
                className={`t-label grid h-9 min-w-9 place-items-center rounded-full px-2 text-[0.7rem] transition sm:min-w-10 ${
                  current ? "bg-ink text-bg" : "text-ink-2 hover:text-ink"
                }`}
              >
                {l.toUpperCase()}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
