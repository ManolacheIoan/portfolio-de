import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { ui } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { Arrow } from "./Arrow";
import { SectionLink } from "./SectionLink";
import { CvLinks } from "./CvLinks";
import { PowerLines } from "./PowerLines";

const d = (s: string) => ({ "--d": s }) as CSSProperties;

/** Splits a word into letters that slide up one after another (pure CSS, see .hero-letter). */
function Letters({ word, start }: { word: string; start: number }) {
  return (
    <span className="hero-word" aria-hidden="true">
      {[...word].map((ch, i) => (
        <span key={i} className="hero-letter" style={{ "--i": start + i } as CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pb-44 pt-24 sm:pt-28 md:pb-40 lg:min-h-[100svh]">
      {/* Background: power lines along the bottom, fading upwards */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 opacity-80 [mask-image:linear-gradient(to_top,#000_50%,transparent)] md:h-[34%] md:min-h-52">
        <PowerLines />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]" />

      <div className="container-x">
        {/* Top line */}
        <div className="fade-up flex flex-wrap items-center justify-between gap-3" style={d("0.05s")}>
          <p className="t-label text-muted">{t.hero.eyebrow}</p>
          <p className="t-label inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3 py-1.5 text-ink backdrop-blur">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[#4fbf6a]" aria-hidden="true" />
            {profile.availability[lang]}
          </p>
        </div>

        <div className="mt-10 grid items-end gap-10 md:grid-cols-12 lg:mt-16">
          {/* Photo */}
          <div className="fade-up order-first md:order-last md:col-span-4" style={d("0.15s")}>
            <figure className="relative w-36 sm:w-48 md:ml-auto md:w-full md:max-w-[22rem]">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
              <img
                src={asset(profile.photo)}
                alt={t.photoAlt}
                width={1200}
                height={1500}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-[1.2rem] border border-line object-cover shadow-[var(--shadow)]"
              />
              <span aria-hidden="true" className="node-ping absolute -left-1.5 top-8 h-3 w-3 rounded-full border-2 border-bg bg-accent" />
            </figure>
          </div>

          <div className="md:col-span-8">
            <h1 id="hero-title" className="t-display text-[clamp(3.2rem,11vw,9.5rem)] [font-variation-settings:'opsz'_96,'wdth'_92]">
              <span className="sr-only">
                {profile.name}. {profile.headline[lang]}
              </span>
              <span className="block">
                <Letters word={profile.firstName} start={0} />
              </span>
              <span className="block">
                <Letters word={profile.lastName} start={profile.firstName.length} />
                <span className="hero-word pr-[0.1em]" aria-hidden="true">
                  <span className="hero-letter text-accent-fg" style={{ "--i": profile.name.length + 1 } as CSSProperties}>
                    .
                  </span>
                </span>
              </span>
            </h1>
            <p className="fade-up mt-6 font-display text-[clamp(1.35rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-[-0.02em]" style={d("0.35s")}>
              {profile.headline[lang]}
            </p>
            <p className="fade-up t-lead mt-4 max-w-[46ch] text-ink-2" style={d("0.45s")}>
              {profile.message[lang]}
            </p>
            <div className="fade-up mt-8 flex flex-wrap items-center gap-3" style={d("0.55s")}>
              <SectionLink lang={lang} id="contact" toHeading className="btn btn-primary">
                {t.hero.contact} <Arrow />
              </SectionLink>
              <CvLinks lang={lang} />
            </div>
          </div>
        </div>

        <div className="fade-up mt-12 hidden justify-center lg:flex" style={d("0.8s")}>
          <SectionLink lang={lang} id="about" toHeading className="t-label inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink">
            {t.hero.scroll} <Arrow dir="s" className="h-3.5 w-3.5" />
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
