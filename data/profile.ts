import type { L, LList } from "../lib/i18n";

/**
 * Everything about you, in one place. Used by the site and by the CV (scripts/cv.ts).
 * Keep the facts here identical for all three languages.
 */
export const profile = {
  name: "Ioan Manolache",
  firstName: "Ioan",
  lastName: "Manolache",
  age: 23,
  country: { de: "Rumänien", en: "Romania", ro: "România" } satisfies L,

  email: "ioan.manolache.dev@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/ioan-manolache-469a2a31b/",
    github: "https://github.com/ManolacheIoan",
  },

  photo: "/me.jpg",
  /** CV files in /public/cv. There is no Romanian CV: /ro/ offers both. */
  cv: { de: "/cv/Lebenslauf-Ioan-Manolache.pdf", en: "/cv/CV-Ioan-Manolache-EN.pdf" },

  headline: {
    de: "Abgeschlossenes Ingenieurstudium in Rumänien: Automatisierung und Angewandte Informatik",
    en: "Engineering degree completed in Romania: Automation and Applied Informatics",
    ro: "Studii de inginerie absolvite în România: Automatică și Informatică Aplicată",
  } satisfies L,

  /** The central message. */
  message: {
    de: "Ich arbeite mich gern gründlich ein, lerne die Aufgaben in der Praxis und kann später auch bei Technik und IT helfen.",
    en: "I'm keen to learn the job thoroughly in practice, and later help with technology and IT as well.",
    ro: "Învăț cu plăcere meseria temeinic, în practică, și mai târziu pot ajuta și la partea tehnică și IT.",
  } satisfies L,

  availability: {
    de: "Verfügbar ab Januar/Februar 2027",
    en: "Available from January/February 2027",
    ro: "Disponibil din ianuarie/februarie 2027",
  } satisfies L,

  /** Fields I want to work in. Used in the CV header and in metadata. */
  fields: {
    de: "Elektrotechnik und Energie · Automatisierung · IT · Neue Technologien",
    en: "Electrical engineering and energy · Automation · IT · New technologies",
    ro: "Electrotehnică și energie · Automatizări · IT · Tehnologii noi",
  } satisfies L,

  about: {
    de: [
      "Ich bin Ioan, 23 Jahre alt und komme aus Rumänien. Ich habe meinen Bachelor in Automatisierungstechnik und Angewandter Informatik an der Universität „Dunărea de Jos“ in Galați abgeschlossen.",
      "Bisher habe ich vor allem Software entwickelt. Die Grundlagen der Elektrotechnik kenne ich aus dem Studium. Praktische Erfahrung möchte ich jetzt sammeln. Ich lerne schnell und frage nach, wenn ich etwas nicht weiß.",
      "Jetzt möchte ich mich in der Praxis richtig in eine Stelle einarbeiten, im Team, am liebsten im Büro, aber auch Einsätze vor Ort sind für mich kein Problem. Ich suche eine langfristige Stelle in Deutschland.",
    ],
    en: [
      "I'm Ioan, 23, from Romania. I completed my bachelor's degree in Automation and Applied Informatics at “Dunărea de Jos” University of Galați.",
      "So far I have mostly developed software. I know the basics of electrical engineering from my studies. Now I want to gain practical experience. I learn quickly and I ask when I don't know something.",
      "Now I want to properly learn a job in practice, in a team, preferably in the office, though I'm perfectly happy to work on site too. I'm looking for a long-term position in Germany.",
    ],
    ro: [
      "Sunt Ioan, am 23 de ani și sunt din România. Am absolvit licența în Automatică și Informatică Aplicată la Universitatea „Dunărea de Jos” din Galați.",
      "Până acum am lucrat mai ales în software. Bazele electrotehnicii le știu din facultate. Acum vreau să capăt experiență practică. Învăț repede și întreb când nu știu ceva.",
      "Vreau să învăț o meserie cu adevărat, în practică, în echipă, de preferat la birou, dar nu am nicio problemă cu lucrul pe teren. Caut un loc de muncă pe termen lung în Germania.",
    ],
  } satisfies LList,

  facts: [
    { label: { de: "Alter", en: "Age", ro: "Vârstă" }, value: { de: "23 Jahre", en: "23", ro: "23 de ani" } },
    { label: { de: "Herkunft", en: "From", ro: "Din" }, value: { de: "Rumänien", en: "Romania", ro: "România" } },
    {
      label: { de: "Studium", en: "Degree", ro: "Studii" },
      value: { de: "B.Sc. Automatisierung & Informatik", en: "BSc Automation & Informatics", ro: "Licență Automatică și Informatică" },
    },
    {
      label: { de: "Gesucht", en: "Looking for", ro: "Caut" },
      value: { de: "Langfristige Stelle", en: "Long-term position", ro: "Loc pe termen lung" },
    },
  ] satisfies { label: L; value: L }[],
};

/**
 * Public address of the site (no trailing slash). Provisional: GitHub Pages project URL.
 * Change it with NEXT_PUBLIC_SITE_URL; its path (/portfolio-de) becomes the Next.js basePath.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://manolacheioan.github.io/portfolio-de").replace(/\/$/, "");
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/$/, "");
