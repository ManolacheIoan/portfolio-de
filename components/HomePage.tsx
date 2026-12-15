import type { Lang } from "@/lib/i18n";
import { Hero } from "./Hero";
import { About, Interests, Languages, Strengths, Studies, Team } from "./Sections";
import { Journey } from "./Journey";
import { ProjectsSection } from "./ProjectsSection";
import { Contact } from "./Contact";
import { PersonJsonLd } from "./JsonLd";
import { PageTransition } from "./PageTransition";

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <PageTransition>
      <div>
        <PersonJsonLd lang={lang} />
        <Hero lang={lang} />
        <About lang={lang} />
        <Interests lang={lang} />
        <Strengths lang={lang} />
        <Team lang={lang} />
        <Studies lang={lang} />
        <Journey lang={lang} />
        <ProjectsSection lang={lang} />
        <Languages lang={lang} />
        <Contact lang={lang} />
      </div>
    </PageTransition>
  );
}
