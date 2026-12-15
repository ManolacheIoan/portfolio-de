import { profile } from "@/data/profile";
import { education, interests, languages, readiness, strengths, teamwork } from "@/data/sections";
import { ui } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";
import { FieldIcon } from "./FieldIcon";
import { Arrow } from "./Arrow";

const sectionCls = "container-x scroll-mt-20 py-16 sm:py-24";

/** 2 · Über mich */
export function About({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.about;
  return (
    <section id="about" aria-labelledby="about-title" className={sectionCls}>
      <SectionHead index="01" kicker={t.kicker} title={t.title} id="about-title" />
      <div className="mt-12 grid gap-12 sm:mt-16 md:grid-cols-12 md:gap-10">
        <Reveal className="hidden md:col-span-4 md:block">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img
            src={asset(profile.photo)}
            alt={ui[lang].photoAlt}
            width={1200}
            height={1500}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-[1.2rem] border border-line object-cover grayscale-[35%]"
          />
        </Reveal>
        <div className="md:col-span-7 md:col-start-6">
          <div className="grid gap-6">
            {profile.about[lang].map((para, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={i === 0 ? "font-display text-[clamp(1.35rem,2.3vw,1.9rem)] font-medium leading-[1.3] tracking-[-0.02em]" : "t-lead text-ink-2"}>
                  {para}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {profile.facts.map((f) => (
                <div key={f.label.de} className="bg-bg p-4 sm:p-5">
                  <dt className="t-label text-muted">{f.label[lang]}</dt>
                  <dd className="mt-2 font-display text-base font-medium tracking-[-0.01em] sm:text-lg">{f.value[lang]}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** 3 · Das interessiert mich */
export function Interests({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.interests;
  return (
    <section id="interests" aria-labelledby="interests-title" className={sectionCls}>
      <SectionHead index="02" kicker={t.kicker} title={t.title} id="interests-title" aside={<p className="t-lead max-w-[60ch] text-ink-2">{t.lead}</p>} />
      <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map((f, i) => (
          <Reveal as="li" key={f.id} delay={(i % 3) * 0.06} className={i === 0 ? "lg:row-span-1" : ""}>
            <article className="field-card group relative h-full overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <span aria-hidden="true" className="field-line absolute inset-x-0 top-0 h-[2px] origin-left bg-accent" />
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-line-strong text-accent-fg">
                  <FieldIcon name={f.icon} />
                </span>
                <span className="t-label text-muted">0{i + 1}</span>
              </div>
              <h3 className="t-h3 mt-6 text-2xl">{f.title[lang]}</h3>
              <dl className="mt-4 grid gap-4">
                <div>
                  <dt className="t-label text-muted">{t.what}</dt>
                  <dd className="mt-1.5 text-ink-2">{f.what[lang]}</dd>
                </div>
                <div>
                  <dt className="t-label text-accent-fg">{t.learn}</dt>
                  <dd className="mt-1.5">{f.learn[lang]}</dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/** 4 · Was ich mitbringe + 5 · Wozu ich bereit bin */
export function Strengths({ lang }: { lang: Lang }) {
  const t = ui[lang].sections;
  return (
    <section id="strengths" aria-labelledby="strengths-title" className={sectionCls}>
      <SectionHead index="03" kicker={t.strengths.kicker} title={t.strengths.title} id="strengths-title" />
      <ol className="mt-12 border-t border-line sm:mt-16 md:ml-[25%]">
        {strengths.map((s, i) => (
          <Reveal as="li" key={s.title.de} delay={i * 0.04} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[3rem_1fr_1.2fr] sm:items-baseline sm:gap-6">
            <span className="t-label text-accent-fg">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">{s.title[lang]}</h3>
            <p className="text-ink-2">{s.text[lang]}</p>
          </Reveal>
        ))}
      </ol>

      <div id="ready" className="mt-20 scroll-mt-24 sm:mt-28">
        <SectionHead index="04" kicker={t.ready.kicker} title={t.ready.title} id="ready-title" />
        <ul className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 md:ml-[25%] lg:grid-cols-3">
          {readiness.map((r, i) => (
            <Reveal as="li" key={r.de} delay={i * 0.04}>
              <span className="flex min-h-16 items-center gap-4 rounded-2xl border border-line px-5 py-4 text-lg">
                <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                {r[lang]}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 6 · Was ich im Team beitragen kann (willingness, not experience) */
export function Team({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.team;
  return (
    <section id="team" aria-labelledby="team-title" className={sectionCls}>
      <SectionHead index="05" kicker={t.kicker} title={t.title} id="team-title" />
      <ol className="relative mt-12 grid gap-4 sm:mt-16 md:ml-[25%] md:grid-cols-2 md:gap-10">
        {teamwork.map((step, i) => (
          <Reveal as="li" key={step.when.de} delay={i * 0.1} className="relative">
            <div className={`h-full rounded-2xl border p-6 sm:p-7 ${i === 0 ? "border-accent/60 bg-surface" : "border-dashed border-line-strong"}`}>
              <p className="t-label flex items-center gap-2 text-accent-fg">
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-accent" : "border border-accent"}`} />
                {step.when[lang]}
              </p>
              <p className="mt-4 font-display text-xl font-medium leading-snug tracking-[-0.02em]">{step.text[lang]}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {step.items.map((it) => (
                  <li key={it.de} className="rounded-full border border-line px-3 py-1.5 text-sm text-ink-2">
                    {it[lang]}
                  </li>
                ))}
              </ul>
            </div>
            {i === 0 ? (
              <span aria-hidden="true" className="absolute -right-8 top-1/2 hidden -translate-y-1/2 text-accent-fg md:block">
                <Arrow className="h-5 w-5" />
              </span>
            ) : null}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/** 7 · Studium */
export function Studies({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.studies;
  return (
    <section id="studies" aria-labelledby="studies-title" className={sectionCls}>
      <SectionHead index="06" kicker={t.kicker} title={t.title} id="studies-title" />
      <div className="mt-12 grid gap-6 sm:mt-16 md:ml-[25%]">
        {education.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.06}>
            <article className="grid gap-4 border-b border-line pb-8 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <p className="t-label pt-1.5 text-muted">{e.period}</p>
              <div>
                <p className="t-label">
                  <span className={`rounded-full px-2.5 py-1 text-[0.65rem] ${i === 0 ? "bg-accent text-on-accent" : "border border-line-strong"}`}>{e.note[lang]}</span>
                </p>
                <h3 className="t-h3 mt-4 text-[clamp(1.6rem,3vw,2.4rem)]">
                  {e.degree[lang]} <span className="text-muted">·</span> {e.program[lang]}
                </h3>
                <p className="mt-3 text-lg">{e.school[lang]}</p>
                <p className="mt-1 text-muted">{e.faculty[lang]}</p>
                {e.thesis ? (
                  <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
                    <p className="t-label text-muted">{t.thesis}</p>
                    <p className="mt-2 font-display text-lg font-medium tracking-[-0.01em]">{e.thesis.title[lang]}</p>
                    <p className="mt-2 text-ink-2">{e.thesis.summary[lang]}</p>
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** 10 · Sprachen. Meter: 6 segments, A1 … C2 / native. */
export function Languages({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.languages;
  const scale = ["A1", "A2", "B1", "B2", "C1", "C2"];
  return (
    <section id="languages" aria-labelledby="languages-title" className={sectionCls}>
      <SectionHead index="09" kicker={t.kicker} title={t.title} id="languages-title" />
      <ul className="mt-12 grid gap-3 sm:mt-16 md:ml-[25%]">
        {languages.map((l, i) => (
          <Reveal as="li" key={l.name.de} delay={i * 0.06}>
            <div className="grid items-center gap-4 rounded-2xl border border-line p-5 sm:grid-cols-[10rem_1fr_auto] sm:gap-8">
              <p className="font-display text-xl font-semibold tracking-[-0.02em]">{l.name[lang]}</p>
              <div aria-hidden="true" className="grid grid-cols-6 gap-1.5">
                {scale.map((s, k) => (
                  <span key={s} className="grid gap-1.5">
                    <span className={`h-2 rounded-full ${k < l.meter ? "bg-accent" : "bg-surface-2"}`} />
                    <span className="t-label text-center text-[0.6rem] text-muted">{s}</span>
                  </span>
                ))}
              </div>
              <p className="sm:text-right">
                <span className="font-medium">{l.level[lang]}</span>
                {l.note ? <span className="block text-sm text-muted">{l.note[lang]}</span> : null}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
