"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { journey } from "@/data/sections";
import { ui } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";

/** 8 · Mein Weg: one conductor with nodes. The copper line is "energised" as you scroll. */
export function Journey({ lang }: { lang: Lang }) {
  const t = ui[lang].sections.journey;
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="journey" data-jump="section" aria-labelledby="journey-title" className="container-x scroll-mt-20 py-16 sm:py-24">
      <SectionHead index="07" kicker={t.kicker} title={t.title} id="journey-title" />
      <ol ref={ref} className="relative mt-12 grid gap-12 sm:mt-16 md:ml-[25%] md:gap-14">
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line-strong" />
        <motion.span aria-hidden="true" style={{ scaleY: reduce ? 1 : progress }} className="absolute bottom-2 left-[7px] top-2 w-[2px] -translate-x-[0.5px] origin-top bg-accent" />
        {journey.map((step, i) => (
          <li key={i} className="relative pl-12 sm:pl-16">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border-2 border-accent ${step.goal ? "node-ping bg-accent" : "bg-bg"}`}
            />
            <Reveal delay={0.04}>
              <p className="t-label text-accent-fg">{step.date[lang]}</p>
              <h3 className={`t-h3 mt-2 ${step.goal ? "text-[clamp(1.6rem,3.2vw,2.6rem)]" : "text-[clamp(1.4rem,2.4vw,2rem)]"}`}>{step.title[lang]}</h3>
              <p className="mt-2 max-w-[60ch] text-ink-2">{step.text[lang]}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
