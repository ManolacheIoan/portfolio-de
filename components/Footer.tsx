import Link from "next/link";
import { profile } from "@/data/profile";
import { ui } from "@/data/ui";
import { paths, type Lang } from "@/lib/i18n";
import { SocialIcon } from "./SocialIcon";
import { Arrow } from "./Arrow";
import { SectionLink } from "./SectionLink";
import { PowerLines } from "./PowerLines";

export function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const socials = [
    { name: "linkedin" as const, href: profile.socials.linkedin, label: "LinkedIn" },
    { name: "github" as const, href: profile.socials.github, label: "GitHub" },
  ];
  const sections = ["about", "interests", "projects", "journey", "contact"] as const;

  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="container-x grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="t-label text-muted">{profile.name}</p>
          <p className="mt-3 max-w-[38ch] text-ink-2">{profile.message[lang]}</p>
          <p className="t-label mt-4 inline-flex items-center gap-2 text-ink">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            {profile.availability[lang]}
          </p>
        </div>
        <nav aria-label={t.footerNavLabel} className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {sections.map((id) => (
              <li key={id}>
                <SectionLink lang={lang} id={id} className="link-u inline-flex min-h-11 items-center">
                  {t.nav[id]}
                </SectionLink>
              </li>
            ))}
            <li>
              <Link className="link-u inline-flex min-h-11 items-center" href={paths.projects(lang)}>
                {t.sections.projects.all}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="flex items-start gap-2 md:col-span-3 md:justify-end">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="grid h-11 w-11 place-items-center rounded-full border border-line transition hover:border-accent hover:bg-accent hover:text-on-accent"
            >
              <SocialIcon name={s.name} />
            </a>
          ))}
        </div>
      </div>

      {/* A last stretch of line, then the name */}
      <div aria-hidden="true" className="mt-14 h-24 sm:h-32">
        <PowerLines variant="footer" />
      </div>
      <p aria-hidden="true" className="footer-mark container-x select-none whitespace-nowrap text-center font-display font-bold leading-[0.8] tracking-[-0.06em]">
        Manolache<span className="ml-[0.08em] text-accent-fg">.</span>
      </p>

      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
        </p>
        <ul className="flex flex-wrap gap-x-5">
          <li>
            <Link href={paths.imprint(lang)} className="link-u inline-flex min-h-11 items-center">
              {t.footer.imprint}
            </Link>
          </li>
          <li>
            <Link href={paths.privacy(lang)} className="link-u inline-flex min-h-11 items-center">
              {t.footer.privacy}
            </Link>
          </li>
        </ul>
        <SectionLink lang={lang} id="top" className="link-u inline-flex min-h-11 items-center gap-2">
          {t.footer.top} <Arrow dir="n" className="h-3.5 w-3.5" />
        </SectionLink>
      </div>
    </footer>
  );
}
