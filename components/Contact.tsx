"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { ui } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";
import { SocialIcon } from "./SocialIcon";
import { Arrow } from "./Arrow";
import { CvLinks } from "./CvLinks";

/** 11 · Kontakt: email, LinkedIn, GitHub. No phone, no address, no form. */
export function Contact({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.contact;
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
    } catch {
      setState("error");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  const socials = [
    { name: "linkedin" as const, href: profile.socials.linkedin, label: "LinkedIn", handle: "in/ioan-manolache" },
    { name: "github" as const, href: profile.socials.github, label: "GitHub", handle: "ManolacheIoan" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-x scroll-mt-20 pb-24 pt-20 sm:pb-32 sm:pt-28">
      <SectionHead index="10" kicker={t.kicker} title={t.title} id="contact-title" />
      <div className="mt-12 sm:mt-16 md:ml-[25%]">
        <Reveal>
          <p className="t-lead max-w-[48ch] text-ink-2">{t.lead}</p>
          <p className="t-label mt-10 text-muted">{t.email}</p>
          <a
            href={`mailto:${profile.email}`}
            className="link-u mt-3 inline-block break-all font-display text-[clamp(1.5rem,4.6vw,3.4rem)] font-semibold leading-tight tracking-[-0.03em]"
          >
            {profile.email}
          </a>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {t.email} <Arrow dir="ne" />
            </a>
            <button type="button" onClick={copy} className="btn btn-ghost">
              {state === "copied" ? t.copied : t.copy}
            </button>
            <span role="status" aria-live="polite" className="text-sm text-muted">
              {state === "error" ? t.copyError : state === "copied" ? t.copied : ""}
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line p-5 transition hover:border-accent"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-line-strong transition group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                    <SocialIcon name={s.name} />
                  </span>
                  <span>
                    <span className="block font-medium">{s.label}</span>
                    <span className="block text-sm text-muted">{s.handle}</span>
                  </span>
                  <Arrow dir="ne" className="ml-auto h-4 w-4 text-muted transition group-hover:text-accent-fg" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <CvLinks lang={lang} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
