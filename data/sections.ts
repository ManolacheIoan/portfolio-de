import type { L } from "../lib/i18n";

/** 3 · Das interessiert mich. `icon` is drawn in components/FieldIcon.tsx. */
export const interests: { id: string; icon: string; title: L; what: L; learn: L }[] = [
  {
    id: "installation",
    icon: "socket",
    title: { de: "Elektroinstallation", en: "Electrical installation", ro: "Instalații electrice" },
    what: {
      de: "Leitungen, Schalter, Steckdosen und Verteiler in Gebäuden installieren.",
      en: "Installing cables, switches, sockets and distribution boards in buildings.",
      ro: "Montarea cablurilor, prizelor, întrerupătoarelor și tablourilor electrice în clădiri.",
    },
    learn: {
      de: "Sauber und sicher arbeiten, die Vorschriften kennen, richtig messen und prüfen.",
      en: "Working cleanly and safely, knowing the rules, measuring and testing correctly.",
      ro: "Să lucrez curat și sigur, să cunosc normele, să măsor și să verific corect.",
    },
  },
  {
    id: "grids",
    icon: "pylon",
    title: { de: "Freileitungen und Energienetze", en: "Overhead lines and power grids", ro: "Linii aeriene și rețele de energie" },
    what: {
      de: "Strom über Masten und Leitungen bis zu den Häusern bringen.",
      en: "Carrying power over poles and lines all the way to homes.",
      ro: "Transportul curentului prin stâlpi și linii până la case.",
    },
    learn: {
      de: "Montage an Masten und Leitungen, Arbeitssicherheit und wie ein Netz aufgebaut ist.",
      en: "Assembly work on poles and lines, work safety and how a grid is built.",
      ro: "Montajul pe stâlpi și linii, siguranța muncii și cum e construită o rețea.",
    },
  },
  {
    id: "automation",
    icon: "plc",
    title: { de: "Automatisierung", en: "Automation", ro: "Automatizări" },
    what: {
      de: "Anlagen mit Steuerungen, Sensoren und Antrieben automatisch laufen lassen.",
      en: "Running equipment automatically with controllers, sensors and drives.",
      ro: "Instalații care funcționează singure, cu automate, senzori și motoare.",
    },
    learn: {
      de: "Wie Steuerungen in echten Anlagen verdrahtet und gewartet werden.",
      en: "How controllers are wired and maintained in real installations.",
      ro: "Cum se cablează și se întrețin automatele în instalații reale.",
    },
  },
  {
    id: "it",
    icon: "network",
    title: { de: "IT", en: "IT", ro: "IT" },
    what: {
      de: "Computer, Netzwerke und Programme, die ein Betrieb jeden Tag braucht.",
      en: "Computers, networks and software a company needs every day.",
      ro: "Calculatoare, rețele și programe de care o firmă are nevoie în fiecare zi.",
    },
    learn: {
      de: "Wie IT im Betrieb und auf der Baustelle praktisch hilft.",
      en: "How IT helps in practice, in the office and on site.",
      ro: "Cum ajută IT-ul concret, la birou și pe șantier.",
    },
  },
  {
    id: "docs",
    icon: "doc",
    title: { de: "Technische Dokumentation", en: "Technical documentation", ro: "Documentație tehnică" },
    what: {
      de: "Pläne, Messprotokolle und Berichte, damit später jeder sieht, was gemacht wurde.",
      en: "Plans, test reports and records, so anyone can later see what was done.",
      ro: "Planuri, procese-verbale de măsurători și rapoarte, ca oricine să vadă mai târziu ce s-a făcut.",
    },
    learn: {
      de: "Welche Dokumente in der Praxis zählen und wie man sie richtig führt.",
      en: "Which documents matter in practice and how to keep them properly.",
      ro: "Ce documente contează în practică și cum se țin corect.",
    },
  },
];

/** 4 · Was ich mitbringe. */
export const strengths: { title: L; text: L }[] = [
  {
    title: { de: "Technisches Studium", en: "Technical degree", ro: "Studii tehnice" },
    text: {
      de: "Bachelor in Automatisierungstechnik und Angewandter Informatik, Master läuft.",
      en: "Bachelor's in Automation and Applied Informatics, master's in progress.",
      ro: "Licență în Automatică și Informatică Aplicată, master în curs.",
    },
  },
  {
    title: { de: "Software-Erfahrung", en: "Software experience", ro: "Experiență în software" },
    text: {
      de: "Eigene Web-Anwendungen als Prototypen, mit Hilfe von KI-Werkzeugen gebaut. Ich plane, prüfe und teste.",
      en: "My own web applications as prototypes, built with the help of AI tools. I plan, review and test.",
      ro: "Aplicații web proprii, ca prototipuri, făcute cu ajutorul instrumentelor AI. Eu planific, verific și testez.",
    },
  },
  {
    title: {
      de: "Grundlagen der Elektrotechnik aus dem Studium",
      en: "Basics of electrical engineering from my studies",
      ro: "Bazele electrotehnicii, din facultate",
    },
    text: {
      de: "Theoretisches Grundwissen. Praktische Erfahrung habe ich noch nicht.",
      en: "Theoretical basics. I don't have hands-on experience yet.",
      ro: "Cunoștințe teoretice de bază. Încă nu am experiență practică.",
    },
  },
  {
    title: { de: "Führerschein Klasse B", en: "Driving licence, category B", ro: "Permis de conducere, categoria B" },
    text: { de: "Ich kann zu Baustellen fahren.", en: "I can drive to job sites.", ro: "Pot conduce până pe șantiere." },
  },
  {
    title: { de: "Englisch C1", en: "English C1", ro: "Engleză C1" },
    text: {
      de: "Ich verstehe technische Texte und Anleitungen gut.",
      en: "I understand technical texts and manuals well.",
      ro: "Înțeleg bine textele tehnice și instrucțiunile.",
    },
  },
];

/** 5 · Wozu ich bereit bin. */
export const readiness: L[] = [
  { de: "Von Grund auf lernen", en: "Learn from the ground up", ro: "Să învăț de la zero" },
  { de: "Im Team arbeiten", en: "Work in a team", ro: "Să lucrez în echipă" },
  { de: "Auf der Baustelle arbeiten", en: "Work on site", ro: "Să lucrez pe șantier" },
  { de: "Reisen (Montage)", en: "Travel (installation jobs)", ro: "Să călătoresc (montaj)" },
  { de: "Mein Deutsch verbessern", en: "Improve my German", ro: "Să-mi îmbunătățesc germana" },
  { de: "Weiterbildungen machen", en: "Take further training", ro: "Să fac cursuri de perfecționare" },
];

/** 6 · Was ich im Team beitragen kann. Phrased as willingness, not experience. */
export const teamwork: { when: L; text: L; items: L[] }[] = [
  {
    when: { de: "Zuerst", en: "First", ro: "Întâi" },
    text: {
      de: "Überall mit anpacken, wo ich gebraucht werde, und dabei den Beruf lernen.",
      en: "Lend a hand wherever I'm needed, and learn the trade while doing it.",
      ro: "Pun mâna oriunde e nevoie de mine și învăț meseria din mers.",
    },
    items: [
      { de: "Praktische Mitarbeit", en: "Hands-on work", ro: "Muncă practică" },
      { de: "Zuhören und nachfragen", en: "Listening and asking", ro: "Ascult și întreb" },
    ],
  },
  {
    when: { de: "Später, wenn das Team es braucht", en: "Later, if the team needs it", ro: "Mai târziu, dacă echipa are nevoie" },
    text: {
      de: "Ich bin gern bereit, auch digitale Aufgaben zu übernehmen.",
      en: "I'm happy to take on digital tasks as well.",
      ro: "Pot prelua cu plăcere și sarcini digitale.",
    },
    items: [
      { de: "Digitale Arbeitszeiten", en: "Digital time records", ro: "Pontaj digital" },
      { de: "Berichte", en: "Reports", ro: "Rapoarte" },
      { de: "Dokumentation", en: "Documentation", ro: "Documentație" },
    ],
  },
];

/** 7 · Studium. Newest first. */
export const education: {
  id: string;
  period: string;
  degree: L;
  program: L;
  school: L;
  faculty: L;
  note: L;
  thesis?: { title: L; summary: L };
}[] = [
  {
    id: "master",
    period: "2026 –",
    degree: { de: "Master", en: "Master's degree", ro: "Master" },
    program: {
      de: "Automatisierungstechnik und Angewandte Informatik",
      en: "Automation and Applied Informatics",
      ro: "Automatică și Informatică Aplicată",
    },
    school: {
      de: "Universität „Dunărea de Jos“ Galați",
      en: "“Dunărea de Jos” University of Galați",
      ro: "Universitatea „Dunărea de Jos” din Galați",
    },
    faculty: {
      de: "Fakultät für Automatisierung, Computer, Elektrotechnik und Elektronik",
      en: "Faculty of Automation, Computers, Electrical Engineering and Electronics",
      ro: "Facultatea de Automatică, Calculatoare, Inginerie Electrică și Electronică",
    },
    note: {
      de: "Läuft, mit einer Vollzeitstelle vereinbar",
      en: "In progress, compatible with a full-time job",
      ro: "În curs, compatibil cu un post cu normă întreagă",
    },
  },
  {
    id: "bachelor",
    period: "2022 – 2026",
    degree: { de: "Bachelor", en: "Bachelor's degree", ro: "Licență" },
    program: {
      de: "Automatisierungstechnik und Angewandte Informatik",
      en: "Automation and Applied Informatics",
      ro: "Automatică și Informatică Aplicată",
    },
    school: {
      de: "Universität „Dunărea de Jos“ Galați",
      en: "“Dunărea de Jos” University of Galați",
      ro: "Universitatea „Dunărea de Jos” din Galați",
    },
    faculty: {
      de: "Fakultät für Automatisierung, Computer, Elektrotechnik und Elektronik",
      en: "Faculty of Automation, Computers, Electrical Engineering and Electronics",
      ro: "Facultatea de Automatică, Calculatoare, Inginerie Electrică și Electronică",
    },
    note: { de: "Abgeschlossen", en: "Completed", ro: "Absolvită" },
    thesis: {
      title: {
        de: "Abschlussarbeit: „Progres 100“, eine Handy-App gegen schlechte Gewohnheiten",
        en: "Thesis: “Progres 100”, a mobile app for breaking bad habits",
        ro: "Lucrarea de licență: „Progres 100”, o aplicație mobilă pentru renunțarea la obiceiurile nocive",
      },
      summary: {
        de: "Mit React Native, Expo und Firebase. Die App zeigt den Fortschritt und gibt Tipps, die mit KI (Claude API) erzeugt werden.",
        en: "Built with React Native, Expo and Firebase. The app tracks progress and gives tips generated with AI (Claude API).",
        ro: "Construită cu React Native, Expo și Firebase. Aplicația urmărește progresul și dă sfaturi generate cu AI (Claude API).",
      },
    },
  },
];

/** 8 · Mein Weg. Oldest first. */
export const journey: { date: L; title: L; text: L; goal?: boolean }[] = [
  {
    date: { de: "2022", en: "2022", ro: "2022" },
    title: { de: "Studienbeginn", en: "Start of my studies", ro: "Încep facultatea" },
    text: {
      de: "Bachelor in Automatisierungstechnik und Angewandter Informatik in Galați.",
      en: "Bachelor's in Automation and Applied Informatics in Galați.",
      ro: "Licență în Automatică și Informatică Aplicată, la Galați.",
    },
  },
  {
    date: { de: "Jan. – März 2024", en: "Jan – Mar 2024", ro: "ian. – mar. 2024" },
    title: { de: "Praktikum bei Thecon, Galați", en: "Internship at Thecon, Galați", ro: "Practică la Thecon, Galați" },
    text: {
      de: "Drei Monate Praktikum im Rahmen des Studiums: HTML, CSS und JavaScript für Webprojekte der Firma.",
      en: "A three-month university internship: HTML, CSS and JavaScript for the company's web projects.",
      ro: "Trei luni de practică în cadrul facultății: HTML, CSS și JavaScript pentru proiectele web ale firmei.",
    },
  },
  {
    date: { de: "2026", en: "2026", ro: "2026" },
    title: { de: "Bachelor abgeschlossen", en: "Bachelor's completed", ro: "Termin licența" },
    text: {
      de: "Abschlussarbeit: die Handy-App „Progres 100“.",
      en: "Thesis: the mobile app “Progres 100”.",
      ro: "Lucrarea de licență: aplicația mobilă „Progres 100”.",
    },
  },
  {
    date: { de: "2026", en: "2026", ro: "2026" },
    title: { de: "Master und eigene Projekte", en: "Master's and my own projects", ro: "Master și proiecte proprii" },
    text: {
      de: "Masterstudium beginnt. In der Freizeit baue ich eigene Prototypen, zum Beispiel Șantier+ für Arbeitszeiten auf der Baustelle.",
      en: "I start my master's. In my free time I build my own prototypes, for example Șantier+ for tracking hours on site.",
      ro: "Încep masterul. În timpul liber construiesc prototipuri proprii, de exemplu Șantier+, pentru pontajul pe șantier.",
    },
  },
  {
    date: { de: "2027", en: "2027", ro: "2027" },
    title: {
      de: "Ziel ab Januar/Februar 2027: praktischer Einstieg in Deutschland",
      en: "Goal from January/February 2027: a hands-on start in Germany",
      ro: "Obiectiv din ianuarie/februarie 2027: un început practic în Germania",
    },
    text: {
      de: "Eine langfristige Stelle in einem Betrieb, in dem ich den Beruf in der Praxis lerne.",
      en: "A long-term position at a company where I learn the trade in practice.",
      ro: "Un loc de muncă pe termen lung, într-o firmă unde învăț meseria în practică.",
    },
    goal: true,
  },
];

/** 10 · Sprachen. `level` is 0–6 (A1 = 1 … C2 = 6, native = 6) for the meter. */
export const languages: { name: L; level: L; meter: number; note?: L }[] = [
  {
    name: { de: "Rumänisch", en: "Romanian", ro: "Română" },
    level: { de: "Muttersprache", en: "Native", ro: "Limba maternă" },
    meter: 6,
  },
  { name: { de: "Englisch", en: "English", ro: "Engleză" }, level: { de: "C1", en: "C1", ro: "C1" }, meter: 5 },
  {
    name: { de: "Deutsch", en: "German", ro: "Germană" },
    level: { de: "A1", en: "A1", ro: "A1" },
    meter: 1,
    note: { de: "Ich lerne jeden Tag.", en: "I'm learning every day.", ro: "Învăț în fiecare zi." },
  },
];
