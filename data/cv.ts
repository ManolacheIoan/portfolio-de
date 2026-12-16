/**
 * CV-only texts (German and English). Every fact here must also be on the site:
 * tests/content.spec.ts checks the project names against data/projects.ts.
 */
type CvL = { de: string; en: string };

export const cv = {
  title: { de: "Lebenslauf", en: "Curriculum Vitae" } satisfies CvL,
  role: {
    de: "Berufseinstieg in Elektrotechnik, Energie und Automatisierung",
    en: "Career start in electrical engineering, energy and automation",
  } satisfies CvL,
  profile: {
    de: "Absolvent (B.Sc.) der Automatisierungstechnik und Angewandten Informatik aus Rumänien, 23 Jahre. Bisher vor allem Software, die Grundlagen der Elektrotechnik kenne ich aus dem Studium. Praktische Erfahrung möchte ich jetzt sammeln. Ich arbeite mich gern gründlich ein, bevorzugt im Büro, Einsätze vor Ort sind für mich aber kein Problem. Später kann ich auch bei Technik und IT helfen. Ich suche eine langfristige Stelle in Deutschland.",
    en: "Graduate (BSc) in Automation and Applied Informatics from Romania, 23. So far mostly software; I know the basics of electrical engineering from my studies. Now I want to gain practical experience. I'm keen to learn the job thoroughly, preferably office-based, though I'm happy to work on site too. Later I can also help with technology and IT. I'm looking for a long-term position in Germany.",
  } satisfies CvL,
  headings: {
    de: {
      profile: "Kurzprofil",
      education: "Studium",
      experience: "Praktische Erfahrung",
      projects: "Eigene Projekte",
      skills: "Kenntnisse",
      languages: "Sprachen",
      ready: "Bereitschaft",
      contact: "Kontakt",
      interests: "Interessen",
    },
    en: {
      profile: "Profile",
      education: "Education",
      experience: "Work experience",
      projects: "Own projects",
      skills: "Skills",
      languages: "Languages",
      ready: "Ready to",
      contact: "Contact",
      interests: "Interests",
    },
  },
  projectsNote: {
    de: "Prototypen in der Freizeit, mit Hilfe von KI-Werkzeugen gebaut (ich plane, prüfe und teste). Keine echten Kunden.",
    en: "Free-time prototypes built with the help of AI tools (I plan, review and test). No real clients.",
  } satisfies CvL,
  /** Names must match data/projects.ts. */
  projects: [
    {
      name: "Șantier+",
      de: "Web-App für Baufirmen: Arbeiter erfassen ihre Zeiten per Handy; Baustellen, Material, Budget, Fotojournal, fertige Stundenliste.",
      en: "Web app for construction firms: workers log their hours by phone; sites, materials, budget, photo log, ready timesheet.",
    },
    {
      name: "Manotek Watch",
      de: "Überwachung von Websites mit automatischen Störungsmeldungen; über 660 Backend-Tests, CI/CD, Prometheus/Grafana.",
      en: "Website monitoring with automatic incident alerts; 660+ backend tests, CI/CD, Prometheus/Grafana.",
    },
    {
      name: "Devizo",
      de: "Angebote direkt auf der Baustelle am Handy erstellen und als Link an den Kunden senden.",
      en: "Write quotes on the phone, right on site, and send them to the client as a link.",
    },
    {
      name: "Revizia",
      de: "Online-Termine und Fahrzeughistorie für Autowerkstätten; KI-Assistent vorbereitet, derzeit simuliert.",
      en: "Online bookings and vehicle history for car workshops; AI assistant prepared, currently simulated.",
    },
  ],
  moreProjects: {
    de: "Weitere: Facturo, TapMenu, FitPlan, AlegeMasina und 18 Demo-Websites (Details im Portfolio).",
    en: "More: Facturo, TapMenu, FitPlan, AlegeMasina and 18 demo websites (details in the portfolio).",
  } satisfies CvL,
  skills: [
    {
      label: { de: "Elektrik", en: "Electrical" },
      value: {
        de: "Grundlagen der Elektrotechnik aus dem Studium (Theorie, noch keine Praxis)",
        en: "Basics of electrical engineering from my studies (theory, no hands-on practice yet)",
      },
    },
    {
      label: { de: "Software", en: "Software" },
      value: {
        de: "Python, FastAPI, PostgreSQL, TypeScript, React, Next.js, Docker, Git, automatisierte Tests",
        en: "Python, FastAPI, PostgreSQL, TypeScript, React, Next.js, Docker, Git, automated tests",
      },
    },
    { label: { de: "Führerschein", en: "Driving licence" }, value: { de: "Klasse B", en: "Category B" } },
  ],
  internship: {
    period: { de: "01/2024 – 03/2024", en: "01/2024 – 03/2024" },
    title: { de: "Praktikum Webentwicklung · Thecon, Galați", en: "Web development intern · Thecon, Galați" },
    text: {
      de: "Praktikum im Rahmen des Studiums: HTML, CSS und JavaScript für Webprojekte der Firma.",
      en: "University internship: HTML, CSS and JavaScript for the company's web projects.",
    },
  },
  ready: {
    de: "Gründliche Einarbeitung · Teamarbeit · Büro und Einsätze vor Ort · Dienstreisen · Deutsch verbessern · Weiterbildungen",
    en: "Thorough onboarding · Teamwork · Office and on-site work · Business travel · Improve my German · Further training",
  } satisfies CvL,
};
