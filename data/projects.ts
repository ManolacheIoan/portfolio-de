import type { L, LList } from "../lib/i18n";

/**
 * All projects. They are my own prototypes, built in my free time with the help of AI tools,
 * without real clients. Screenshots show only made-up demo data.
 *
 * tier: "featured" = big blocks on the home page (problem / what I did / what I learned),
 *       "app" = other applications, "demo" = compact grid of demo websites (fictional businesses).
 */
export type Tier = "featured" | "app" | "demo";
/** Drives the colored dot next to the status. */
export type StatusTone = "ready" | "local" | "wip" | "demo";

export type Project = {
  slug: string;
  name: string;
  tier: Tier;
  tagline: L;
  description: LList;
  features: LList;
  /** Only for featured projects. */
  story?: { problem: L; did: L; learned: L };
  status: L;
  statusTone: StatusTone;
  /** Tech ids from data/tech.ts. */
  tech: string[];
  /** Base name of the main screenshot in public/projects (without -640/-960/-1200.webp). */
  image?: string;
  /** Extra screenshots for the project page. */
  gallery?: { image: string; alt: L }[];
  /** Built-in diagram instead of a screenshot (for projects without an interface yet). */
  diagram?: "tapmenu";
  /** Without href the entry is shown as plain text (e.g. "Code on request"). */
  links?: { label: L; href?: string }[];
};

const NEXT_TS = ["nextjs", "react", "typescript"];
const BACKEND = ["python", "fastapi", "postgresql", "sqlalchemy", "rest", "pytest", "docker"];
const SITE = [...NEXT_TS, "tailwind", "seo", "a11y"];

const onRequest = { label: { de: "Code auf Anfrage", en: "Code on request", ro: "Cod la cerere" } };
const source = (href: string) => ({ label: { de: "Quellcode", en: "Source code", ro: "Cod sursă" }, href });
const live = (href: string) => ({ label: { de: "Live-Demo", en: "Live demo", ro: "Demo live" }, href });

const DEMO: L = { de: "Demo", en: "Demo", ro: "Demo" };
const PROTOTYPE_LOCAL: L = {
  de: "Prototyp · läuft lokal",
  en: "Prototype · runs locally",
  ro: "Prototip · rulează local",
};

export const projects: Project[] = [
  // ─────────────── Featured ───────────────
  {
    slug: "santier-plus",
    name: "Șantier+",
    tier: "featured",
    tagline: {
      de: "Arbeitszeiten und Baustellen für kleine Baufirmen, direkt vom Handy.",
      en: "Working hours and job sites for small construction firms, straight from the phone.",
      ro: "Pontaj și șantiere pentru firme mici de construcții, direct din telefon.",
    },
    story: {
      problem: {
        de: "Idee: Arbeitszeiten auf der Baustelle ohne Papierzettel erfassen.",
        en: "Idea: track hours on site without paper sheets.",
        ro: "Ideea: pontaj pe șantier fără foi de hârtie.",
      },
      did: {
        de: "Arbeiter erfassen ihre Zeiten per Handy. Der Chef sieht Baustellen, Bauabschnitte, Material, Budget und ein Fotojournal und bekommt die Stundenliste fertig für das Büro.",
        en: "Workers log their hours by phone. The boss sees sites, stages, materials, budget and a photo log, and gets the timesheet ready for the office.",
        ro: "Muncitorii își trec orele din telefon. Patronul vede șantierele, etapele, materialele, bugetul și jurnalul foto și primește foaia de prezență gata pentru contabilitate.",
      },
      learned: {
        de: "Wie Arbeit auf Baustellen organisiert wird, wie man die Bedienung einfach hält und wie man die Daten jeder Firma sauber trennt.",
        en: "How work on job sites is organised, how to keep the app simple to use and how to keep each company's data separate.",
        ro: "Cum se organizează munca pe șantier, cum păstrez aplicația simplă și cum țin separat datele fiecărei firme.",
      },
    },
    description: {
      de: [
        "Ein Prototyp für kleine Baufirmen mit 5 bis 50 Mitarbeitenden. Arbeiter melden sich mit einem PIN an und erfassen Beginn, Pause und Ende ihrer Arbeit am Handy, mit großen Knöpfen.",
        "Im Büro gibt es eine gemeinsame Stundenliste mit Korrekturen (mit Begründung und Verlauf), Baustellen mit Bauabschnitten, Materialbewegungen, Budget und ein Fotojournal. Alle Daten in den Bildern sind erfunden.",
      ],
      en: [
        "A prototype for small construction firms with 5 to 50 employees. Workers sign in with a PIN and log start, break and end of work on their phone, with large buttons.",
        "In the office there is a shared timesheet with corrections (with a reason and history), sites with stages, material movements, budget and a photo log. All data in the screenshots is made up.",
      ],
      ro: [
        "Un prototip pentru firme mici de construcții, cu 5–50 de angajați. Muncitorii intră cu un PIN și își trec începutul, pauza și sfârșitul lucrului din telefon, cu butoane mari.",
        "La birou există foaia colectivă de prezență, cu corecturi (cu motiv și istoric), șantiere cu etape, mișcări de materiale, buget și jurnal foto. Toate datele din capturi sunt inventate.",
      ],
    },
    features: {
      de: ["Zeiterfassung am Handy mit PIN", "Gemeinsame Stundenliste mit Korrekturverlauf", "Baustellen und Bauabschnitte", "Material und Budget", "Fotojournal", "Rollen: Chef, Bauleiter, Arbeiter"],
      en: ["Time tracking on the phone with a PIN", "Shared timesheet with correction history", "Sites and stages", "Materials and budget", "Photo log", "Roles: owner, site manager, worker"],
      ro: ["Pontaj din telefon cu PIN", "Foaie colectivă cu istoricul corecturilor", "Șantiere și etape", "Materiale și buget", "Jurnal foto", "Roluri: administrator, șef de șantier, muncitor"],
    },
    status: PROTOTYPE_LOCAL,
    statusTone: "local",
    tech: [...BACKEND, ...NEXT_TS, "tailwind"],
    image: "santier-plus",
    gallery: [
      { image: "santier-plus-pontaj", alt: { de: "Gemeinsame Stundenliste mit Demo-Daten", en: "Shared timesheet with demo data", ro: "Foaia colectivă de pontaj, cu date demo" } },
      { image: "santier-plus-santiere", alt: { de: "Übersicht der Baustellen", en: "Overview of job sites", ro: "Lista de șantiere" } },
      { image: "santier-plus-buget", alt: { de: "Material und Budget einer Baustelle", en: "Materials and budget of a site", ro: "Materiale și buget pe un șantier" } },
    ],
    links: [onRequest],
  },
  {
    slug: "manotek-watch",
    name: "Manotek Watch",
    tier: "featured",
    tagline: {
      de: "Überwachung von Websites, mit über 660 automatischen Backend-Tests.",
      en: "Website monitoring, with 660+ automated backend tests.",
      ro: "Monitorizarea site-urilor, cu peste 660 de teste automate pe backend.",
    },
    story: {
      problem: {
        de: "Wenn eine Website ausfällt, merkt man es oft zu spät.",
        en: "When a website goes down, people often notice too late.",
        ro: "Când un site cade, afli de multe ori prea târziu.",
      },
      did: {
        de: "Ein Dienst prüft Websites regelmäßig, öffnet und schließt Störungen automatisch und schickt Alarme. Dazu über 660 Backend-Tests, CI/CD und Überwachung mit Prometheus und Grafana.",
        en: "A service checks websites regularly, opens and closes incidents automatically and sends alerts. Plus 660+ backend tests, CI/CD and monitoring with Prometheus and Grafana.",
        ro: "Un serviciu verifică periodic site-urile, deschide și închide automat incidentele și trimite alerte. Plus peste 660 de teste backend, CI/CD și monitorizare cu Prometheus și Grafana.",
      },
      learned: {
        de: "Systematisch testen und von Anfang an an Sicherheit, Überwachung und Backups denken.",
        en: "Testing systematically and thinking about security, monitoring and backups from the start.",
        ro: "Să testez sistematic și să mă gândesc de la început la securitate, monitorizare și backup.",
      },
    },
    description: {
      de: [
        "Mein größtes Projekt: ein Dienst, der Websites regelmäßig prüft, Störungen automatisch öffnet und schließt, Alarme auf Discord sendet und warnt, wenn SSL-Zertifikate ablaufen.",
        "Im Hintergrund läuft ein Worker, der Aufgaben sicher übernimmt, auch parallel. Sicherheit ist eingebaut: SSRF-Schutz, verschlüsselte Webhooks, Zwei-Faktor-Anmeldung (2FA) und CSRF-Schutz.",
        "Ich habe über 660 Backend-Tests geschrieben, dazu 149 Unit- und 154 End-to-End-Tests. Außerdem CI/CD, Überwachung mit Prometheus und Grafana, HTTPS und eine Anleitung für Backup und Wiederherstellung.",
      ],
      en: [
        "My biggest project: a service that checks websites periodically, opens and closes incidents automatically, sends Discord alerts and warns when SSL certificates are about to expire.",
        "Behind it runs a background worker that picks up jobs safely, even concurrently. Security is built in: SSRF protection, encrypted webhooks, two-factor authentication (2FA) and CSRF protection.",
        "I wrote 660+ backend tests, plus 149 unit and 154 end-to-end tests. I also set up CI/CD, Prometheus and Grafana monitoring, HTTPS and a backup and restore runbook.",
      ],
      ro: [
        "Cel mai mare proiect al meu: un serviciu care verifică periodic site-urile, deschide și închide automat incidente, trimite alerte pe Discord și avertizează când expiră certificatele SSL.",
        "În spate rulează un worker care preia sarcinile în siguranță, chiar și în paralel. Securitatea e lucrată: protecție SSRF, webhook-uri criptate, autentificare în doi pași (2FA) și protecție CSRF.",
        "Am scris peste 660 de teste pentru backend, plus 149 de teste unitare și 154 end-to-end. Am configurat CI/CD, monitorizare cu Prometheus și Grafana, publicare pe HTTPS și un ghid de backup și restaurare.",
      ],
    },
    features: {
      de: ["Regelmäßige Prüfungen, Störungen automatisch öffnen und schließen", "Alarme auf Discord und Warnungen zu SSL", "Worker mit sicherer paralleler Verarbeitung", "SSRF- und CSRF-Schutz, verschlüsselte Webhooks, 2FA", "660+ Backend-, 149 Unit-, 154 End-to-End-Tests", "CI/CD, Prometheus/Grafana, Backup und Wiederherstellung"],
      en: ["Periodic checks, incidents opened and closed automatically", "Discord alerts and SSL warnings", "Background worker with safe concurrent jobs", "SSRF and CSRF protection, encrypted webhooks, 2FA", "660+ backend, 149 unit, 154 end-to-end tests", "CI/CD, Prometheus/Grafana, backup and restore"],
      ro: ["Verificări periodice, incidente deschise și închise automat", "Alerte pe Discord și avertizări SSL", "Worker cu preluare sigură a sarcinilor în paralel", "Protecție SSRF și CSRF, webhook-uri criptate, 2FA", "660+ teste backend, 149 unitare, 154 end-to-end", "CI/CD, Prometheus/Grafana, backup și restaurare"],
    },
    status: PROTOTYPE_LOCAL,
    statusTone: "local",
    tech: [...BACKEND, ...NEXT_TS, "vitest", "playwright", "githubactions", "caddy", "prometheus", "grafana"],
    image: "manotek-watch",
    links: [onRequest],
  },
  {
    slug: "devizo",
    name: "Devizo",
    tier: "featured",
    tagline: {
      de: "Angebote direkt auf der Baustelle am Handy erstellen und als Link senden.",
      en: "Write quotes on the phone, right on site, and send them as a link.",
      ro: "Oferte făcute din telefon, direct de pe șantier, trimise ca link.",
    },
    story: {
      problem: {
        de: "Idee: ein Angebot direkt auf der Baustelle am Handy erstellen.",
        en: "Idea: write a quote on the phone, right on site.",
        ro: "Ideea: oferta făcută din telefon, direct pe șantier.",
      },
      did: {
        de: "Kunde wählen, Material und Arbeit aus dem Katalog hinzufügen, Link per WhatsApp oder E-Mail senden. Der Kunde nimmt an, lehnt ab oder stellt eine Frage.",
        en: "Pick a client, add materials and labour from a catalogue, send a link by WhatsApp or email. The client accepts, declines or asks a question.",
        ro: "Alegi clientul, adaugi materiale și manoperă din catalog și trimiți linkul pe WhatsApp sau email. Clientul acceptă, refuză sau pune o întrebare.",
      },
      learned: {
        de: "Preise und Mehrwertsteuer genau rechnen und eine App zuerst für das Handy planen.",
        en: "Calculating prices and VAT exactly, and designing an app for the phone first.",
        ro: "Să calculez exact prețurile și TVA-ul și să gândesc aplicația întâi pentru telefon.",
      },
    },
    description: {
      de: [
        "Ein Prototyp für kleine Firmen: Angebote entstehen am Handy aus einem Katalog mit Material und Arbeit. Der Kunde öffnet einen Link, sieht das Angebot als Seite oder PDF und entscheidet dort.",
        "Beträge werden nur im Backend exakt gerechnet, mit Versionen für jede Änderung. Interne Aufschläge sieht der Kunde nie. Alle Firmen und Daten in den Bildern sind erfunden.",
      ],
      en: [
        "A prototype for small companies: quotes are built on the phone from a catalogue of materials and labour. The client opens a link, sees the quote as a page or PDF and decides there.",
        "Amounts are calculated exactly, only in the backend, with a version for every change. The client never sees internal markups. All companies and data in the screenshots are made up.",
      ],
      ro: [
        "Un prototip pentru firme mici: ofertele se fac din telefon, dintr-un catalog de materiale și manoperă. Clientul deschide un link, vede oferta ca pagină sau PDF și decide acolo.",
        "Sumele se calculează exact, doar în backend, cu câte o versiune pentru fiecare modificare. Adaosul intern nu ajunge niciodată la client. Toate firmele și datele din capturi sunt inventate.",
      ],
    },
    features: {
      de: ["Angebot am Handy aus Katalog", "Link per WhatsApp oder E-Mail", "Kunde nimmt an, lehnt ab oder fragt nach", "PDF mit Logo", "Versionen bei jeder Änderung", "Mehrwertsteuer und Rabatt exakt gerechnet"],
      en: ["Quote on the phone from a catalogue", "Link by WhatsApp or email", "Client accepts, declines or asks", "PDF with logo", "A version for every change", "VAT and discounts calculated exactly"],
      ro: ["Ofertă din telefon, din catalog", "Link pe WhatsApp sau email", "Clientul acceptă, refuză sau întreabă", "PDF cu logo", "Versiune nouă la fiecare modificare", "TVA și discount calculate exact"],
    },
    status: PROTOTYPE_LOCAL,
    statusTone: "local",
    tech: [...BACKEND, ...NEXT_TS, "tailwind"],
    image: "devizo",
    gallery: [
      { image: "devizo-oferta", alt: { de: "Angebotsliste, ein angenommenes Angebot und die Ansicht des Kunden (Demo-Daten)", en: "Quote list, an accepted quote and the client's view (demo data)", ro: "Lista de oferte, o ofertă acceptată și ce vede clientul (date demo)" } },
    ],
    links: [onRequest],
  },
  {
    slug: "revizia",
    name: "Revizia",
    tier: "featured",
    tagline: {
      de: "Online-Termine und Fahrzeughistorie für Autowerkstätten.",
      en: "Online bookings and vehicle history for car workshops.",
      ro: "Programări online și istoricul mașinilor pentru service-uri auto.",
    },
    story: {
      problem: {
        de: "Idee: Online-Termine und Fahrzeughistorie für Autowerkstätten.",
        en: "Idea: online bookings and vehicle history for car workshops.",
        ro: "Ideea: programări online și istoricul mașinii pentru service-uri.",
      },
      did: {
        de: "Buchungsseite mit echter Verfügbarkeit, Kalender mit Drag & Drop, Arbeitsaufträge als PDF und Erinnerungen. Ein KI-Assistent für Anfragen ist vorbereitet, läuft im Moment aber nur simuliert.",
        en: "A booking page with real availability, a drag-and-drop calendar, PDF job sheets and reminders. An AI assistant for requests is prepared, but currently runs only in simulated mode.",
        ro: "Pagină de programare cu disponibilitate reală, calendar cu drag & drop, fișe de lucru PDF și remindere. Un asistent AI pentru cereri e pregătit, dar deocamdată rulează doar simulat.",
      },
      learned: {
        de: "Kalender- und Verfügbarkeitslogik und wie man KI vorsichtig einbindet: mit Kostenlimit und Freigabe durch einen Menschen.",
        en: "Calendar and availability logic, and how to add AI carefully: with a cost limit and human approval.",
        ro: "Logica de calendar și disponibilitate și cum integrez AI cu grijă: cu limită de cost și aprobare de către un om.",
      },
    },
    description: {
      de: [
        "Ein Prototyp für Autowerkstätten, Reifendienste und Waschanlagen. Kunden buchen ohne Konto: Leistung, Tag und Uhrzeit, Kontaktdaten. Angezeigt werden nur wirklich freie Zeiten, mit Öffnungszeiten, Pausen und parallelen Arbeitsplätzen.",
        "Intern gibt es einen Kalender mit Drag & Drop, Arbeitsaufträge mit Teilen und Kilometerstand als PDF und die komplette Historie jedes Fahrzeugs. Der KI-Assistent ist im Moment nur simuliert: Anfragen landen als „wartend“ im Kalender und ein Mensch muss sie freigeben.",
      ],
      en: [
        "A prototype for car workshops, tyre shops and car washes. Customers book without an account: service, day and time, contact details. Only truly free slots are shown, based on opening hours, breaks and parallel bays.",
        "Inside there is a drag-and-drop calendar, job sheets with parts and mileage as PDF, and the full history of every car. The AI assistant is currently only simulated: requests appear as “pending” in the calendar and a person has to approve them.",
      ],
      ro: [
        "Un prototip pentru service-uri auto, vulcanizări și spălătorii. Clientul se programează fără cont: serviciu, zi și oră, date de contact. Apar doar orele cu adevărat libere, după program, pauze și posturi în paralel.",
        "În aplicație există calendar cu drag & drop, fișe de lucru cu piese și kilometraj în PDF și istoricul complet al fiecărei mașini. Asistentul AI e deocamdată doar simulat: cererile apar „în așteptare” în calendar și trebuie aprobate de un om.",
      ],
    },
    features: {
      de: ["Buchungsseite ohne Konto", "Echte Verfügbarkeit mit Pausen und Arbeitsplätzen", "Kalender mit Drag & Drop, auch per Tastatur", "Arbeitsaufträge als PDF, Fahrzeughistorie", "Erinnerungen (Termin, Hauptuntersuchung, Service)", "KI-Assistent vorbereitet, derzeit simuliert"],
      en: ["Booking page without an account", "Real availability with breaks and bays", "Drag-and-drop calendar, keyboard too", "PDF job sheets, vehicle history", "Reminders (booking, inspection, service)", "AI assistant prepared, currently simulated"],
      ro: ["Pagină de programare fără cont", "Disponibilitate reală, cu pauze și posturi", "Calendar cu drag & drop, și din tastatură", "Fișe de lucru PDF, istoricul mașinii", "Remindere (programare, ITP, revizie)", "Asistent AI pregătit, deocamdată simulat"],
    },
    status: PROTOTYPE_LOCAL,
    statusTone: "local",
    tech: [...BACKEND, ...NEXT_TS, "tailwind", "claude"],
    image: "revizia",
    gallery: [
      { image: "revizia-calendar", alt: { de: "Kalender mit Demo-Terminen", en: "Calendar with demo bookings", ro: "Calendar cu programări demo" } },
      { image: "revizia-programare", alt: { de: "Öffentliche Buchungsseite", en: "Public booking page", ro: "Pagina publică de programare" } },
      { image: "revizia-fise", alt: { de: "Arbeitsaufträge des Tages", en: "Today's job sheets", ro: "Fișele de lucru ale zilei" } },
    ],
    links: [onRequest],
  },

  // ─────────────── Other applications ───────────────
  {
    slug: "facturo",
    name: "Facturo",
    tier: "app",
    tagline: {
      de: "Kunden, Angebote und Rechnungen für kleine Firmen in Rumänien.",
      en: "Clients, quotes and invoices for small companies in Romania.",
      ro: "Clienți, oferte și facturi pentru firme mici din România.",
    },
    description: {
      de: [
        "Ein Prototyp vom Angebot bis zur Zahlung: Kundenliste, Verkaufs-Pipeline, Angebote mit PDF und Annahme-Link, Rechnungen mit Nummernkreisen, Mehrwertsteuer, Teilzahlungen und Mahnungen.",
        "Rechnungen können als XML im rumänischen e-Factura-Format erzeugt werden. Die Übermittlung an das staatliche System ist vorbereitet, aber nur mit Testdaten geprüft.",
      ],
      en: [
        "A prototype from quote to payment: client list, sales pipeline, quotes with PDF and an accept link, invoices with numbering series, VAT, partial payments and reminders.",
        "Invoices can be generated as XML in the Romanian e-Factura format. Sending to the state system is prepared, but only checked with test data.",
      ],
      ro: [
        "Un prototip de la ofertă la încasare: listă de clienți, pipeline de vânzări, oferte cu PDF și link de acceptare, facturi pe serii, TVA, plăți parțiale și reamintiri.",
        "Facturile se pot genera ca XML în formatul e-Factura. Trimiterea în SPV e pregătită, dar verificată doar cu date de test.",
      ],
    },
    features: {
      de: ["Kunden und Pipeline", "Angebote mit PDF und Annahme-Link", "Rechnungen, Mehrwertsteuer, Teilzahlungen", "e-Factura-XML (Prototyp)", "Übersicht und Excel-Export"],
      en: ["Clients and pipeline", "Quotes with PDF and accept link", "Invoices, VAT, partial payments", "e-Factura XML (prototype)", "Dashboard and Excel export"],
      ro: ["Clienți și pipeline", "Oferte cu PDF și link de acceptare", "Facturi, TVA, plăți parțiale", "XML e-Factura (prototip)", "Panou și export Excel"],
    },
    status: PROTOTYPE_LOCAL,
    statusTone: "local",
    tech: [...BACKEND, ...NEXT_TS, "tailwind"],
    image: "facturo",
    links: [onRequest],
  },
  {
    slug: "tapmenu",
    name: "TapMenu",
    tier: "app",
    tagline: {
      de: "QR-Speisekarte und Bestellungen am Tisch für Restaurants.",
      en: "QR menu and table ordering for restaurants.",
      ro: "Meniu cu QR și comenzi de la masă pentru restaurante.",
    },
    description: {
      de: [
        "Gäste scannen einen QR-Code am Tisch, sehen die Speisekarte und bestellen. Bestellungen gehen live an Küche, Bar und Service.",
        "Bisher gibt es nur das Backend: API, Live-Verbindung über WebSocket, Tisch-QR-Codes als PDF, Rechnungen und automatische Tests. Die Oberfläche fehlt noch.",
      ],
      en: [
        "Guests scan a QR code at the table, see the menu and order. Orders go live to the kitchen, bar and waiters.",
        "So far only the backend exists: API, live connection over WebSocket, table QR codes as PDF, bills and automated tests. The interface is still missing.",
      ],
      ro: [
        "Clienții scanează un cod QR de pe masă, văd meniul și comandă. Comenzile ajung în timp real la bucătărie, bar și ospătari.",
        "Deocamdată există doar backend-ul: API, conexiune în timp real prin WebSocket, coduri QR pentru mese în PDF, note de plată și teste automate. Interfața lipsește încă.",
      ],
    },
    features: {
      de: ["API für Speisekarte, Bestellungen und Tische", "Live-Updates über WebSocket", "QR-Codes der Tische als PDF", "Rollen: Inhaber, Service, Bar", "Automatische Tests"],
      en: ["API for menu, orders and tables", "Live updates over WebSocket", "Table QR codes as PDF", "Roles: owner, waiter, bar", "Automated tests"],
      ro: ["API pentru meniu, comenzi și mese", "Actualizări în timp real prin WebSocket", "Coduri QR pentru mese în PDF", "Roluri: proprietar, ospătar, bar", "Teste automate"],
    },
    status: { de: "Backend-Prototyp, in Arbeit", en: "Backend prototype, in progress", ro: "Prototip de backend, în lucru" },
    statusTone: "wip",
    tech: [...BACKEND, "redis"],
    diagram: "tapmenu",
    links: [onRequest],
  },
  {
    slug: "alegemasina",
    name: "AlegeMasina",
    tier: "app",
    tagline: {
      de: "Hilft bei der Wahl eines Gebrauchtwagens in Rumänien.",
      en: "Helps you choose a used car in Romania.",
      ro: "Te ajută să alegi o mașină second-hand în România.",
    },
    description: {
      de: [
        "Vier Fragen zu Budget, Nutzung und Vorlieben, dann eine Liste passender Modelle, jedes mit einer erklärten Bewertung: Man sieht, warum es diese Note bekommt, nicht nur die Zahl.",
        "Dazu ein Katalog mit Filtern, ein Vergleich zwischen Modellen und Rechner für die echten Kosten.",
      ],
      en: [
        "Four questions about budget, usage and preferences, then a list of matching models, each with an explained score: you see why it got that score, not just the number.",
        "Around the recommendations there is a filterable catalogue, a side-by-side comparison and calculators for the real running costs.",
      ],
      ro: [
        "Patru întrebări despre buget, utilizare și preferințe, apoi o listă de modele potrivite, fiecare cu un scor explicat: vezi de ce a primit nota respectivă, nu doar nota.",
        "În jurul recomandărilor am construit un catalog cu filtre, o comparație între modele și calculatoare pentru costurile reale de folosire.",
      ],
    },
    features: {
      de: ["Vier Fragen und eine erklärte Bewertung", "Modellkatalog mit Filtern", "Vergleich von bis zu 4 Modellen", "Kostenrechner", "Favoriten"],
      en: ["Four questions and an explained score", "Model catalogue with filters", "Comparison of up to 4 models", "Cost calculators", "Favourites"],
      ro: ["Patru întrebări și un scor explicat", "Catalog de modele cu filtre", "Comparație între până la 4 modele", "Calculatoare de cost", "Favorite"],
    },
    status: { de: "In Arbeit", en: "In progress", ro: "În lucru" },
    statusTone: "wip",
    tech: [...NEXT_TS, "tailwind"],
    image: "alegemasina",
    links: [onRequest],
  },
  {
    slug: "fitplan",
    name: "FitPlan",
    tier: "app",
    tagline: {
      de: "Trainingsplan am Handy, nach klaren, nachvollziehbaren Regeln.",
      en: "A training plan on your phone, built from clear, checkable rules.",
      ro: "Plan de antrenament pe telefon, după reguli clare și verificabile.",
    },
    description: {
      de: [
        "Eine installierbare Handy-App (PWA) mit Benutzerkonten. Trainingsplan und Kalorienziele entstehen aus klaren Regeln, die man nachprüfen kann, nicht aus einem KI-Modell.",
        "Dazu ein Tagebuch für Training, Mahlzeiten und Gewicht, Fortschritt in Diagrammen und ein Sicherheits-Check am Anfang.",
      ],
      en: [
        "An installable phone app (PWA) with accounts. The gym plan and calorie targets come from clear rules you can check, not from an AI model.",
        "It also keeps a log of workouts, meals and weight, charts your progress and starts with a safety screening.",
      ],
      ro: [
        "O aplicație instalabilă pe telefon (PWA), cu conturi. Planul de sală și țintele de calorii vin din reguli clare, pe care le poți verifica, nu dintr-un model AI.",
        "Pe lângă plan, ține un jurnal de antrenamente, mese și greutate, arată progresul în grafice și începe cu un screening de siguranță.",
      ],
    },
    features: {
      de: ["Trainingsplan und Kalorienziele nach Regeln", "Tagebuch für Training, Essen, Gewicht", "Fortschrittsdiagramme", "Sicherheits-Check", "Konten, als App installierbar"],
      en: ["Gym plan and calorie targets from rules", "Workout, meal and weight log", "Progress charts", "Safety screening", "Accounts, installable as an app"],
      ro: ["Plan de sală și ținte de calorii după reguli", "Jurnal de antrenamente, mese și greutate", "Grafice de progres", "Screening de siguranță", "Conturi, instalabilă ca aplicație"],
    },
    status: { de: "Funktioniert und getestet · nicht veröffentlicht", en: "Working and tested · not launched", ro: "Funcțional și testat · nelansat" },
    statusTone: "ready",
    tech: [...NEXT_TS, "python", "fastapi", "rest", "postgresql", "pwa"],
    image: "fitplan",
    links: [source("https://github.com/ManolacheIoan/fitplan")],
  },
  {
    slug: "progres-100",
    name: "Progres 100",
    tier: "app",
    tagline: {
      de: "Handy-App gegen schlechte Gewohnheiten, mit KI-Tipps. Meine Bachelorarbeit.",
      en: "A mobile app for breaking bad habits, with AI tips. My bachelor's thesis.",
      ro: "Aplicație mobilă pentru renunțarea la obiceiurile nocive, cu sfaturi AI. Lucrarea mea de licență.",
    },
    description: {
      de: [
        "Meine Bachelorarbeit: eine Handy-App, die hilft, schlechte Gewohnheiten aufzugeben und den Fortschritt Tag für Tag zu verfolgen, nach dem Motto „Jeder Tag zählt“.",
        "Gebaut mit React Native und Expo, Daten in Firebase. Persönliche Tipps werden mit KI über die Claude API erzeugt.",
      ],
      en: [
        "My bachelor's thesis: a mobile app that helps you break harmful habits and track your progress day by day, built around the motto “Every day counts”.",
        "Built with React Native and Expo, with data in Firebase. Personal tips are generated with AI through the Claude API.",
      ],
      ro: [
        "Lucrarea mea de licență: o aplicație mobilă care te ajută să renunți la obiceiurile nocive și să-ți urmărești progresul zi de zi, după motto-ul „Fiecare zi contează”.",
        "Am construit-o cu React Native și Expo, cu datele în Firebase, iar sfaturile personalizate sunt generate cu AI prin Claude API.",
      ],
    },
    features: {
      de: ["Handy-App mit React Native und Expo", "Täglicher Fortschritt", "KI-Tipps (Claude API)", "Daten in Firebase"],
      en: ["Mobile app with React Native and Expo", "Daily progress", "AI tips (Claude API)", "Data in Firebase"],
      ro: ["Aplicație mobilă cu React Native și Expo", "Progres zilnic", "Sfaturi AI (Claude API)", "Date în Firebase"],
    },
    status: { de: "Bachelorarbeit", en: "Bachelor's thesis", ro: "Lucrare de licență" },
    statusTone: "ready",
    tech: ["reactnative", "expo", "firebase", "claude"],
    image: "progres-100",
    links: [source("https://github.com/ManolacheIoan/progres100")],
  },
  {
    slug: "busola",
    name: "Busola",
    tier: "app",
    tagline: {
      de: "Berufs- und Selbsttest als geführtes Interview in 8 Schritten.",
      en: "A career and self-discovery test, run as an 8-step guided interview.",
      ro: "Test de carieră și autodescoperire, ca un interviu ghidat în 8 etape.",
    },
    description: {
      de: [
        "Busola führt durch acht Schritte, die bekannte Modelle verbinden: Holland, Big Five, Werte, Karriereanker und Ikigai.",
        "Am Ende gibt es ein berechnetes Profil, auf Wunsch einen schriftlichen Bericht von Claude und fünf Experimente für diesen Monat. Die Antworten bleiben im Browser.",
      ],
      en: [
        "Busola walks you through eight steps that combine well-known models: Holland, Big Five, values, career anchors and Ikigai.",
        "At the end you get a computed profile, a written report generated on demand with Claude, and five experiments to try this month. Your answers stay in your browser.",
      ],
      ro: [
        "Busola te trece prin opt etape care combină modele cunoscute: Holland, Big Five, valori, ancore de carieră și Ikigai.",
        "La final primești un profil calculat, un raport scris generat la cerere cu Claude și cinci experimente de încercat chiar luna asta. Răspunsurile rămân în browserul tău.",
      ],
    },
    features: {
      de: ["Geführtes Interview in 8 Schritten", "Holland, Big Five, Werte, Karriereanker, Ikigai", "Berechnetes Profil", "Bericht auf Wunsch mit Claude", "Antworten bleiben im Browser"],
      en: ["8-step guided interview", "Holland, Big Five, values, career anchors, Ikigai", "Computed profile", "Report on demand with Claude", "Answers stay in the browser"],
      ro: ["Interviu ghidat în 8 etape", "Holland, Big Five, valori, ancore de carieră, Ikigai", "Profil calculat", "Raport la cerere cu Claude", "Răspunsurile rămân în browser"],
    },
    status: { de: "Eigenes Projekt", en: "Own project", ro: "Proiect personal" },
    statusTone: "ready",
    tech: ["html", "css", "javascript", "claude"],
    image: "busola",
    links: [source("https://github.com/ManolacheIoan/busola-career-assessment")],
  },
  {
    slug: "viata-de-hibrid",
    name: "Viața de Hibrid",
    tier: "app",
    tagline: {
      de: "Persönliche Website mit zwei Seiten: Studio für Digitales, Arena für Sport.",
      en: "A two-sided personal site: Studio for digital projects, Arena for sport.",
      ro: "Site personal cu două fețe: Studio pentru proiecte digitale, Arena pentru sport.",
    },
    description: {
      de: [
        "Die Startseite ist zweigeteilt: Studio für digitale Projekte und Arena für Sport. Jede Hälfte hat eigene Farben und Animationen.",
        "Dazu eine Galerie, ein Kontaktformular und Animationen beim Scrollen.",
      ],
      en: [
        "The landing page is split in two: Studio, for digital projects, and Arena, for sport. Each half has its own colours and animations.",
        "It also has a gallery, a contact form and scroll animations.",
      ],
      ro: [
        "Pagina de intrare e împărțită în două: Studio, pentru proiecte digitale, și Arena, pentru sport. Fiecare jumătate are culorile și animațiile ei.",
        "Mai are galerie, formular de contact și animații la scroll.",
      ],
    },
    features: {
      de: ["Zweigeteilte Startseite", "Eigene Farben und Animationen je Seite", "Galerie", "Kontaktformular"],
      en: ["Landing split in two", "Own colours and animations per side", "Gallery", "Contact form"],
      ro: ["Intrare împărțită în două", "Culori și animații diferite pe fiecare parte", "Galerie", "Formular de contact"],
    },
    status: { de: "Eigenes Projekt", en: "Own project", ro: "Proiect personal" },
    statusTone: "ready",
    tech: [...NEXT_TS, "tailwind", "motion"],
    image: "viata-de-hibrid",
    links: [source("https://github.com/ManolacheIoan/viata-de-hibrid")],
  },
  {
    slug: "manotek",
    name: "Manotek",
    tier: "app",
    tagline: {
      de: "Website für Manotek, mein eigenes Projekt in der Freizeit.",
      en: "Website for Manotek, my own free-time project.",
      ro: "Site-ul pentru Manotek, proiectul meu din timpul liber.",
    },
    description: {
      de: [
        "Manotek ist mein eigenes Projekt in der Freizeit, keine aktive Firma. Die Website ist statisch, in einem hellen, ruhigen Stil, mit sorgfältiger Typografie, dezenten Animationen und weichem Scrollen.",
      ],
      en: [
        "Manotek is my own free-time project, not an active company. The site is static, in a light, calm style, with careful typography, subtle animations and smooth scrolling.",
      ],
      ro: [
        "Manotek e proiectul meu personal, din timpul liber, nu o firmă activă. Site-ul e static, într-un stil luminos și liniștit, cu tipografie lucrată, animații discrete și scroll lin.",
      ],
    },
    features: {
      de: ["Heller, ruhiger Stil", "Dezente Animationen und weiches Scrollen", "SEO und strukturierte Daten"],
      en: ["Light, calm style", "Subtle animations and smooth scrolling", "SEO and structured data"],
      ro: ["Stil luminos și liniștit", "Animații discrete și scroll lin", "SEO și date structurate"],
    },
    status: { de: "Eigenes Projekt in der Freizeit", en: "Own free-time project", ro: "Proiect personal, din timpul liber" },
    statusTone: "ready",
    tech: [...NEXT_TS, "tailwind", "motion", "seo", "a11y"],
    image: "manotek",
    links: [{ label: { de: "Vorschau", en: "Preview", ro: "Previzualizare" }, href: "https://manolacheioan.github.io/manotek-v2/" }],
  },

  // ─────────────── Demo websites (fictional businesses) ───────────────
  {
    slug: "temelia",
    name: "Temelia",
    tier: "demo",
    tagline: { de: "Katalog für einen Baustoffhandel.", en: "Catalogue for a building materials store.", ro: "Catalog pentru un magazin de materiale de construcții." },
    description: {
      de: ["Online-Katalog mit schneller Produktsuche, Filtern nach Kategorien und einer Seite pro Produkt, mit Varianten und einem Knopf „Jetzt anrufen“."],
      en: ["An online catalogue with fast product search, category filters and a page for every product, with variants and a “Call now” button."],
      ro: ["Catalog online cu căutare rapidă de produse, filtre pe categorii și câte o pagină pentru fiecare produs, cu variante și buton „Sună acum”."],
    },
    features: {
      de: ["Schnelle Produktsuche", "Filter nach Kategorien", "Produktseite mit Varianten", "Knopf „Jetzt anrufen“"],
      en: ["Fast product search", "Category filters", "Product pages with variants", "“Call now” button"],
      ro: ["Căutare rapidă de produse", "Filtre pe categorii", "Pagină de produs cu variante", "Buton „Sună acum”"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: [...NEXT_TS, "css"],
    image: "temelia",
    links: [source("https://github.com/ManolacheIoan/materiale-demo")],
  },
  {
    slug: "clarview",
    name: "ClarView Termopane",
    tier: "demo",
    tagline: { de: "Fensterbaufirma, mit Angebots-Konfigurator und Vorher/Nachher-Regler.", en: "Window company, with a quote configurator and a before/after slider.", ro: "Firmă de termopane, cu configurator de ofertă și slider înainte/după." },
    description: {
      de: ["Website für eine Firma für PVC- und Alufenster. Kunden wählen Produkt, Farbe und Maße in einem Konfigurator und bekommen ein Angebot nach dem Aufmaß. Arbeiten werden mit einem Vorher/Nachher-Regler gezeigt."],
      en: ["A site for a PVC and aluminium window company. Customers pick the product, colour and size in a configurator and get a quote after measuring, and past jobs are shown in a before/after slider."],
      ro: ["Site pentru o firmă de tâmplărie PVC și aluminiu. Clientul alege produsul, culoarea și dimensiunile într-un configurator și primește oferta după măsurători, iar lucrările se văd într-un slider înainte/după."],
    },
    features: {
      de: ["Konfigurator für Angebotsanfragen", "Produktseiten", "Vorher/Nachher-Regler", "Montagegebiet"],
      en: ["Quote request configurator", "Product pages", "Before/after slider", "Installation area"],
      ro: ["Configurator pentru cerere de ofertă", "Pagini de produs", "Slider înainte/după", "Zona de montaj"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: SITE,
    image: "clarview",
    links: [live("https://manolacheioan.github.io/termopane-demo/"), source("https://github.com/ManolacheIoan/termopane-demo")],
  },
  {
    slug: "motorpro",
    name: "MotorPro Service Auto",
    tier: "demo",
    tagline: { de: "Autowerkstatt, mit Buchung in 5 Schritten und Service-Rechner.", en: "Car repair shop, with 5-step booking and a service-interval calculator.", ro: "Service auto, cu programare în 5 pași și calculator de revizie." },
    description: {
      de: ["Website für eine Autowerkstatt: Leistungen, Arbeitsablauf, Galerie und häufige Fragen. Ein Rechner zeigt, wann der nächste Service fällig ist. Die Buchung in 5 Schritten geht per E-Mail oder WhatsApp raus."],
      en: ["A site for a car repair shop: services, how the work is done, a gallery and FAQ. A calculator shows when the next service is due, and the 5-step booking goes out by email or WhatsApp."],
      ro: ["Site pentru un service auto: servicii, cum se lucrează, galerie și întrebări frecvente. Un calculator arată când urmează revizia, iar programarea în 5 pași pleacă pe e-mail sau WhatsApp."],
    },
    features: {
      de: ["Buchung in 5 Schritten", "Service-Rechner", "Seiten für Leistungen", "Galerie und häufige Fragen"],
      en: ["5-step booking", "Service-interval calculator", "Service pages", "Gallery and FAQ"],
      ro: ["Programare în 5 pași", "Calculator de revizie", "Pagini de servicii", "Galerie și întrebări frecvente"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: SITE,
    image: "motorpro",
    links: [live("https://manolacheioan.github.io/service-auto-demo/"), source("https://github.com/ManolacheIoan/service-auto-demo")],
  },
  {
    slug: "studio-lumen",
    name: "Studio Lumen",
    tier: "demo",
    tagline: { de: "Friseursalon und Barbershop, mit zwei fertigen Designs.", en: "Hair salon and barbershop, with two ready-made themes.", ro: "Salon și frizerie, cu două teme gata făcute." },
    description: {
      de: ["Website für einen Friseursalon mit Barbershop. Inhalt und Design stehen in einer Datei: Mit einem einzigen Wort wirkt dieselbe Seite fein und hell oder dunkel und klassisch. Die Buchung hat vier Schritte und geht per E-Mail oder WhatsApp raus."],
      en: ["A site for a hair and beauty salon with a barbershop. All content and the theme live in one file: the same build looks soft and refined or dark and classic by changing a single word. Booking takes four steps and goes out by email or WhatsApp."],
      ro: ["Site pentru un salon de înfrumusețare și frizerie. Tot conținutul și tema stau într-un singur fișier: aceeași bază arată feminin și rafinat sau masculin și clasic, schimbând un singur cuvânt. Programarea se face în patru pași și pleacă pe e-mail sau WhatsApp."],
    },
    features: {
      de: ["Zwei Designs: Salon und Barber", "Leistungen mit Dauer und Preis", "Buchung in 4 Schritten", "Galerie mit Filter", "Druckbare Preisliste"],
      en: ["Two themes: salon and barber", "Services with duration and price", "4-step booking", "Filterable gallery", "Printable price list"],
      ro: ["Două teme: salon și barber", "Servicii cu durată și preț", "Programare în 4 pași", "Galerie filtrabilă", "Listă de prețuri printabilă"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: SITE,
    image: "studio-lumen",
    links: [live("https://manolacheioan.github.io/salon-demo/"), source("https://github.com/ManolacheIoan/salon-demo")],
  },
  {
    slug: "forja-fitness",
    name: "Forja Fitness",
    tier: "demo",
    tagline: { de: "Fitnessstudio, mit Mitgliedschaften, Öffnungszeiten und Probetraining.", en: "Gym, with memberships, opening hours and a free trial session.", ro: "Sală de fitness, cu abonamente, program și antrenament de probă." },
    description: {
      de: ["Website für ein Fitnessstudio: Mitgliedschaften, Öffnungszeiten, Kurse, Trainer und Galerie. Ein kurzes Formular fragt ein kostenloses Probetraining an, auch über WhatsApp."],
      en: ["A site for a gym: memberships, opening hours, classes, trainers and a gallery. Visitors ask for a free trial session through a short form that can also go out over WhatsApp."],
      ro: ["Site pentru o sală de fitness: abonamente, program, clase, antrenori și galerie. Vizitatorul cere un antrenament de probă gratuit printr-un formular scurt, care poate pleca și pe WhatsApp."],
    },
    features: {
      de: ["Mitgliedschaften und Öffnungszeiten", "Formular für Probetraining", "Galerie", "Häufige Fragen"],
      en: ["Memberships and opening hours", "Free trial request form", "Gallery", "FAQ"],
      ro: ["Abonamente și program", "Formular pentru antrenament de probă", "Galerie", "Întrebări frecvente"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: SITE,
    image: "forja-fitness",
    links: [live("https://manolacheioan.github.io/forja-fitness-demo/"), source("https://github.com/ManolacheIoan/forja-fitness-demo")],
  },
  {
    slug: "aurelia",
    name: "Restaurant Aurelia",
    tier: "demo",
    tagline: { de: "Restaurant mit Festsaal und Weinkeller, mit Kalender freier Termine.", en: "Restaurant with an event hall and wine cellar, with an availability calendar.", ro: "Restaurant cu sală de evenimente și cramă, cu calendar de date libere." },
    description: {
      de: ["Website für ein Restaurant mit Hochzeits- und Festsaal. Brautpaare sehen sofort die freien Monate, die Menüs und den Saal und fragen dann ein Angebot an."],
      en: ["A site for a restaurant with a wedding and event hall. Couples see the free months, the event menus and the hall at a glance, then ask for a quote."],
      ro: ["Site pentru un restaurant cu sală de nunți și evenimente. Viitorii miri văd din prima lunile libere, meniurile pentru evenimente și sala, apoi cer o ofertă."],
    },
    features: {
      de: ["Kalender freier Termine nach Monaten", "Menüs für Feiern", "Angebotsanfrage, auch per WhatsApp", "Galerie"],
      en: ["Month-by-month availability calendar", "Event menus", "Quote request, with WhatsApp", "Gallery"],
      ro: ["Calendar „Date libere” pe luni", "Meniuri pentru evenimente", "Cerere de ofertă, cu WhatsApp", "Galerie"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: SITE,
    image: "aurelia",
    links: [live("https://manolacheioan.github.io/aurelia-evenimente-demo/"), source("https://github.com/ManolacheIoan/aurelia-evenimente-demo")],
  },
  {
    slug: "conacul-brumarel",
    name: "Conacul Brumărel",
    tier: "demo",
    tagline: { de: "Restaurant mit Zimmern: Speisekarte, Unterkunft und Familienfeiern.", en: "Restaurant with rooms: menu, accommodation and family events.", ro: "Restaurant cu cazare: meniu, camere și evenimente în familie." },
    description: {
      de: ["Website für ein Restaurant mit Pension: Speisekarte nach Kategorien, eine Seite für die Zimmer mit Buchungsanfrage und Familienfeiern."],
      en: ["A site for a restaurant with guest rooms: a full menu by category, an accommodation page with room types and booking requests, plus family events."],
      ro: ["Site pentru un restaurant cu pensiune: meniu complet pe categorii, pagină de cazare cu tipurile de camere și cerere de rezervare, plus evenimente în familie."],
    },
    features: {
      de: ["Speisekarte nach Kategorien", "Zimmer mit Buchungsanfrage", "Feiern", "Fotos aus einer Datei austauschbar"],
      en: ["Menu by category", "Rooms with booking requests", "Events", "Photos swappable from one file"],
      ro: ["Meniu pe categorii", "Cazare cu cerere de rezervare", "Evenimente", "Fotografii înlocuibile dintr-un singur fișier"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: SITE,
    image: "conacul-brumarel",
    links: [live("https://manolacheioan.github.io/conacul-brumarel-demo/"), source("https://github.com/ManolacheIoan/conacul-brumarel-demo")],
  },
  {
    slug: "strada-grill",
    name: "Strada Grill",
    tier: "demo",
    tagline: { de: "Imbiss mit Speisekarte, Warenkorb und Bestellung über WhatsApp.", en: "Fast food with a menu, cart and orders sent over WhatsApp.", ro: "Fast food cu meniu, coș și comandă trimisă pe WhatsApp." },
    description: {
      de: ["Website für einen Imbiss: Speisekarte nach Kategorien, Tagesangebot und ein Warenkorb auf der Seite. Die Bestellung geht über ein Formular oder als eine einzige WhatsApp-Nachricht raus."],
      en: ["A site for a fast food place: a menu by category, a daily offer and an in-page cart. The order goes out through a form or as a single WhatsApp message."],
      ro: ["Site pentru un fast food: meniu pe categorii, oferta zilei și un coș în pagină. Comanda pleacă printr-un formular sau ca un singur mesaj pe WhatsApp."],
    },
    features: {
      de: ["Speisekarte mit Warenkorb", "Tagesangebot", "Bestellung per Formular oder WhatsApp", "Lieferung und Öffnungszeiten"],
      en: ["Menu with cart", "Daily offer", "Order by form or WhatsApp", "Delivery and opening hours"],
      ro: ["Meniu cu coș", "Oferta zilei", "Comandă prin formular sau WhatsApp", "Livrare și program"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: SITE,
    image: "strada-grill",
    links: [live("https://manolacheioan.github.io/strada-grill-demo/"), source("https://github.com/ManolacheIoan/strada-grill-demo")],
  },
  {
    slug: "notariat-avalon",
    name: "Birou Notarial Avalon",
    tier: "demo",
    tagline: { de: "Notariat, mit den nötigen Unterlagen für jede Leistung erklärt.", en: "Notary office, with the required documents explained for every service.", ro: "Birou notarial, cu acte necesare explicate pe fiecare serviciu." },
    description: {
      de: ["Website für ein Notariat mit einer Seite pro Leistung: was sie umfasst, welche Unterlagen nötig sind und wie sie abläuft. Termine werden über die Website gebucht."],
      en: ["A site for a notary office with a page for every service: what it covers, which documents are needed and how it works. Appointments are booked from the site."],
      ro: ["Site pentru un birou notarial, cu câte o pagină pentru fiecare serviciu: ce include, ce acte sunt necesare și cum decurge. Programarea se face din site."],
    },
    features: {
      de: ["Eine Seite pro Leistung", "Listen der nötigen Unterlagen", "Ablauf jedes Verfahrens", "Online-Termin"],
      en: ["A page for every service", "Required-document lists", "How each procedure works", "Online booking"],
      ro: ["Pagină pentru fiecare serviciu", "Liste de acte necesare", "Cum decurge o procedură", "Programare online"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: SITE,
    image: "notariat-avalon",
    links: [live("https://manolacheioan.github.io/notariat-demo/"), source("https://github.com/ManolacheIoan/notariat-demo")],
  },
  {
    slug: "birou-notarial-cervin",
    name: "Birou Notarial Cervin",
    tier: "demo",
    tagline: { de: "Notariat, mit interaktiver Unterlagen-Checkliste und Gebührenrechner.", en: "Notary office, with an interactive document checklist and a fee estimator.", ro: "Birou notarial, cu acte necesare interactive și estimator de onorarii." },
    description: {
      de: ["Website für ein Notariat, die Verfahren leichter verständlich machen will: eine interaktive Liste der nötigen Unterlagen, ein Gebührenrechner und der zeitliche Ablauf jedes Verfahrens. Termine werden direkt über die Website gebucht."],
      en: ["A site for a notary office that tries to make procedures easier to understand: an interactive checklist of required documents, a fee estimator and a timeline for each procedure. Appointments are booked straight from the site."],
      ro: ["Site pentru un birou notarial care încearcă să facă procedurile mai ușor de înțeles: o listă interactivă cu actele necesare, un estimator de onorarii și cronologia fiecărei proceduri. Programarea se face direct din site."],
    },
    features: {
      de: ["Interaktive Unterlagen-Checkliste", "Gebührenrechner", "Ablauf des Verfahrens", "Termine"],
      en: ["Interactive document checklist", "Fee estimator", "Procedure timeline", "Appointments"],
      ro: ["Listă interactivă de acte necesare", "Estimator de onorarii", "Cronologia procedurii", "Programări"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: [...NEXT_TS, "css"],
    image: "birou-notarial-cervin",
    links: [source("https://github.com/ManolacheIoan/birou-notarial-cervin")],
  },
  {
    slug: "aurum-amanet",
    name: "Aurum Amanet",
    tier: "demo",
    tagline: { de: "Pfandhaus, mit Rechner für Goldkredite und einem Shop mit Filtern.", en: "Pawn shop, with a gold loan calculator and a filterable shop.", ro: "Casă de amanet, cu calculator de împrumut pe aur și magazin cu filtre." },
    description: {
      de: ["Website für ein Pfandhaus: was angenommen wird, wie es funktioniert, Rückkauf, Goldankauf und häufige Fragen. Der Rechner zeigt einen ungefähren Betrag nach Feingehalt und Gewicht; Artikel aus dem Shop werden direkt über WhatsApp angefragt."],
      en: ["A site for a pawn shop: what it accepts, how it works, redemption, gold buying and FAQ. The calculator shows an indicative amount by karat and weight, and items for sale can be requested straight on WhatsApp."],
      ro: ["Site pentru o casă de amanet: ce se primește, cum funcționează, răscumpărare, cumpărare de aur și întrebări frecvente. Calculatorul arată o sumă orientativă după titlu și greutate, iar produsele de la vânzare se cer direct pe WhatsApp."],
    },
    features: {
      de: ["Rechner für Goldkredite", "Shop mit Filtern und WhatsApp-Nachricht", "Formular für schnelle Bewertung", "Animationen mit Framer Motion"],
      en: ["Gold loan calculator", "Filterable shop with WhatsApp message", "Quick valuation form", "Framer Motion animations"],
      ro: ["Calculator de împrumut pe aur", "Magazin cu filtre și mesaj WhatsApp", "Formular de evaluare rapidă", "Animații Framer Motion"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: [...SITE, "motion"],
    image: "aurum-amanet",
    links: [live("https://manolacheioan.github.io/amanet-demo/"), source("https://github.com/ManolacheIoan/amanet-demo")],
  },
  {
    slug: "volan-academy",
    name: "Volan Academy",
    tier: "demo",
    tagline: { de: "Fahrschule, mit Übungstest und Online-Anmeldung in 4 Schritten.", en: "Driving school, with a practice quiz and 4-step online enrolment.", ro: "Școală de șoferi, cu test de exersare și înscriere online în 4 pași." },
    description: {
      de: ["Website für eine Fahrschule: Führerscheinklassen, Preispakete, die Schritte bis zum Führerschein, nötige Unterlagen, Fahrzeuge und häufige Fragen. Ein Test mit 10 Fragen gibt sofort Rückmeldung und eine Punktzahl; die Anmeldung in 4 Schritten geht per Formular oder WhatsApp raus."],
      en: ["A site for a driving school: licence categories, price packages, the steps to a licence, required documents, fleet and FAQ. A 10-question quiz gives instant feedback and a score, and the 4-step enrolment goes out by form or WhatsApp."],
      ro: ["Site pentru o școală de șoferi: categorii de permis, pachete de prețuri, pașii până la permis, acte necesare, flotă și întrebări frecvente. Un test de 10 întrebări dă feedback imediat și scor, iar înscrierea în 4 pași pleacă prin formular sau WhatsApp."],
    },
    features: {
      de: ["Übungstest mit Punktzahl", "Anmeldung in 4 Schritten", "Animierte Zeitleiste beim Scrollen", "Lighthouse 100 am Handy"],
      en: ["Practice quiz with score", "4-step enrolment", "Scroll-animated timeline", "Lighthouse 100 on mobile"],
      ro: ["Test de exersare cu scor", "Înscriere în 4 pași", "Timeline animat la scroll", "Lighthouse 100 pe mobil"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: [...SITE, "motion"],
    image: "volan-academy",
    links: [live("https://manolacheioan.github.io/scoala-soferi-demo/"), source("https://github.com/ManolacheIoan/scoala-soferi-demo")],
  },
  {
    slug: "driveline-auto",
    name: "DriveLine Auto",
    tier: "demo",
    tagline: { de: "Gebrauchtwagenhändler, mit filterbarem Bestand und einer Seite pro Auto.", en: "Used-car dealer, with a filterable stock and a page for every car.", ro: "Parc auto cu mașini rulate, cu stoc filtrabil și pagină pentru fiecare mașină." },
    description: {
      de: ["Website für einen Gebrauchtwagenhändler: 14 Autos mit animierten Filtern und Sortierung, dann eine statische Seite pro Auto mit Galerie, Daten, Ausstattung, ungefährer Monatsrate und Probefahrt-Anfrage."],
      en: ["A site for a used-car dealer: a 14-car stock with animated filters and sorting, then a static page for every car with a gallery, specs, equipment, an indicative monthly payment and test-drive booking."],
      ro: ["Site pentru un parc auto: stoc de 14 mașini cu filtre și sortare animate, apoi o pagină statică pentru fiecare mașină, cu galerie, specificații, dotări, rată lunară orientativă și programare la test drive."],
    },
    features: {
      de: ["Bestand mit animierten Filtern", "Statische Seite pro Auto", "Rechner für die Monatsrate", "Strukturierte Daten (Schema.org)"],
      en: ["Stock with animated filters", "Static page for every car", "Monthly payment calculator", "Structured data (Schema.org)"],
      ro: ["Stoc cu filtre animate", "Pagină statică pentru fiecare mașină", "Calculator de rată", "Date structurate (Schema.org)"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: [...SITE, "motion"],
    image: "driveline-auto",
    links: [live("https://manolacheioan.github.io/parc-auto-demo/"), source("https://github.com/ManolacheIoan/parc-auto-demo")],
  },
  {
    slug: "akropolis",
    name: "Akropolis",
    tier: "demo",
    tagline: { de: "Griechische Taverne: Speisekarte, Warenkorb und Bestellung über WhatsApp.", en: "Greek taverna: menu, cart and orders sent over WhatsApp.", ro: "Tavernă grecească: meniu, coș și comandă trimisă pe WhatsApp." },
    description: {
      de: ["Website für eine griechische Taverne mit Speisekarte und Warenkorb. Die Bestellung geht als eine einzige WhatsApp-Nachricht raus, das Restaurant braucht kein weiteres System."],
      en: ["A site for a Greek taverna with a menu and a cart. The order goes out as a single WhatsApp message, so the restaurant needs no other system."],
      ro: ["Site pentru o tavernă grecească, cu meniu și coș de cumpărături. Comanda pleacă sub forma unui singur mesaj pe WhatsApp, deci restaurantul nu are nevoie de alt sistem."],
    },
    features: {
      de: ["Speisekarte mit Warenkorb", "Bestellung als eine WhatsApp-Nachricht", "Helles und dunkles Design"],
      en: ["Menu with cart", "Order as a single WhatsApp message", "Light and dark theme"],
      ro: ["Meniu cu coș", "Comanda ca un singur mesaj WhatsApp", "Temă luminoasă și întunecată"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: ["html", "css", "javascript"],
    image: "akropolis",
    links: [source("https://github.com/ManolacheIoan/akropolis")],
  },
  {
    slug: "zambet-mare",
    name: "Zâmbet Mare",
    tier: "demo",
    tagline: { de: "Zahnarztpraxis für Familien, mit einer animierten Seite für Kinder.", en: "Family dental clinic, with an animated page for kids.", ro: "Clinică stomatologică pentru familie, cu o pagină animată pentru copii." },
    description: {
      de: ["Website für eine Familien-Zahnarztpraxis: Leistungen, Preise, Team und Online-Termin. Für Kinder gibt es eine eigene Seite mit gezeichneten Figuren und einer animierten Putz-Anleitung."],
      en: ["A site for a family dental clinic: services, prices, team and online booking. Kids get their own page, with hand-drawn mascots and an animated brushing demo."],
      ro: ["Site pentru o clinică stomatologică de familie: servicii, prețuri, echipă și programare online. Pentru copii are o pagină separată, cu mascote desenate și o demonstrație animată de periaj."],
    },
    features: {
      de: ["Leistungen, Preise und Team", "Kinderseite mit animierter Putz-Anleitung", "Gezeichnete Figuren", "Online-Termin"],
      en: ["Services, prices and team", "Kids' page with an animated brushing demo", "Hand-drawn mascots", "Online booking"],
      ro: ["Servicii, prețuri și echipă", "Pagină pentru copii cu demonstrație de periaj", "Mascote desenate", "Programare online"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: [...NEXT_TS, "css", "a11y"],
    image: "zambet-mare",
    links: [source("https://github.com/ManolacheIoan/dental-clinic-website")],
  },
  {
    slug: "atelierul-suvitelor",
    name: "Atelierul Șuvițelor",
    tier: "demo",
    tagline: { de: "Salon und Barbershop, mit Buchung in den freien Zeiten jeder Fachkraft.", en: "Salon and barbershop, with booking on each stylist's free slots.", ro: "Salon și barbershop, cu programare pe orele libere ale fiecărui specialist." },
    description: {
      de: ["Website für einen Friseursalon und Barbershop. Die Online-Buchung zeigt nur die freien Zeiten jeder Fachkraft. Dazu eine Galerie und ein helles und dunkles Design."],
      en: ["A site for a hair salon and barbershop. Online booking only shows each specialist's free slots. It also has a gallery and a light and dark theme."],
      ro: ["Site pentru un salon de coafură și barbershop. Programarea online arată doar orele libere ale fiecărui specialist. Mai are galerie și temă luminoasă și întunecată."],
    },
    features: {
      de: ["Buchung mit freien Zeiten je Fachkraft", "Galerie", "Helles und dunkles Design"],
      en: ["Booking with each specialist's free slots", "Gallery", "Light and dark theme"],
      ro: ["Programare cu orele libere ale fiecărui specialist", "Galerie", "Temă luminoasă și întunecată"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: [...NEXT_TS, "css"],
    image: "atelierul-suvitelor",
    links: [source("https://github.com/ManolacheIoan/atelierul-suvitelor")],
  },
  {
    slug: "respiro",
    name: "Respiro",
    tier: "demo",
    tagline: { de: "Massagestudio, mit druckbarem Gutschein und animierter Atemübung.", en: "Massage studio, with a printable gift card and an animated breathing guide.", ro: "Studio de masaj, cu card cadou tipăribil și ghid de respirație animat." },
    description: {
      de: ["Website für ein Massagestudio: Leistungen und Preise, ein druckbarer Gutschein, eine animierte Atemübung und ein Buchungsformular."],
      en: ["A site for a massage studio: services and prices, a printable gift card, an animated breathing guide and a booking form."],
      ro: ["Site pentru un studio de masaj: servicii și prețuri, card cadou care se poate tipări, un ghid de respirație animat și formular de programare."],
    },
    features: {
      de: ["Leistungen und Preise", "Druckbarer Gutschein", "Animierte Atemübung", "Buchungsformular"],
      en: ["Services and prices", "Printable gift card", "Animated breathing guide", "Booking form"],
      ro: ["Servicii și prețuri", "Card cadou tipăribil", "Ghid de respirație animat", "Formular de programare"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: [...NEXT_TS, "css"],
    image: "respiro",
    links: [source("https://github.com/ManolacheIoan/respiro")],
  },
  {
    slug: "clubul-curiosilor",
    name: "Clubul Curioșilor",
    tier: "demo",
    tagline: { de: "Lernzentrum für Kinder von 4 bis 14 Jahren, Angebote als „Missionen“.", en: "Learning center for kids aged 4–14, with programs presented as “missions”.", ro: "Centru educațional pentru copii de 4–14 ani, cu programe prezentate ca „misiuni”." },
    description: {
      de: ["Website für ein Lernzentrum für Kinder von 4 bis 14 Jahren. Die Angebote sind als „Missionen“ dargestellt, mit Filtern, Ferienlagern, gezeichneten Figuren, Online-Anmeldung und einem Veranstaltungskalender. Getestet mit Vitest, Playwright und axe."],
      en: ["A site for a learning center for kids aged 4–14. Programs are presented as “missions”, with filters, camps, hand-drawn characters, online sign-up and an events calendar. Tested with Vitest, Playwright and axe."],
      ro: ["Site pentru un centru educațional pentru copii de 4–14 ani. Programele sunt prezentate ca „misiuni”, cu filtre, tabere, personaje desenate, înscriere online și un calendar de evenimente. Testat cu Vitest, Playwright și axe."],
    },
    features: {
      de: ["Angebote als „Missionen“, mit Filtern", "Ferienlager", "Veranstaltungskalender", "Online-Anmeldung"],
      en: ["Programs as “missions”, with filters", "Camps", "Events calendar", "Online sign-up"],
      ro: ["Programe ca „misiuni”, cu filtre", "Tabere", "Calendar de evenimente", "Înscriere online"],
    },
    status: DEMO,
    statusTone: "demo",
    tech: [...NEXT_TS, "css", "vitest", "playwright", "a11y"],
    image: "clubul-curiosilor",
    links: [live("https://manolacheioan.github.io/clubul-curiosilor/"), source("https://github.com/ManolacheIoan/clubul-curiosilor")],
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const appProjects = projects.filter((p) => p.tier === "app");
export const demoProjects = projects.filter((p) => p.tier === "demo");
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/** Sectors of the demo websites, for the filter. */
export const demoSectors = [
  { id: "build", label: { de: "Bau und Handwerk", en: "Construction and trades", ro: "Construcții și meserii" }, slugs: ["temelia", "clarview"] },
  { id: "auto", label: { de: "Auto", en: "Cars", ro: "Auto" }, slugs: ["motorpro", "driveline-auto", "volan-academy"] },
  { id: "food", label: { de: "Gastronomie", en: "Food and events", ro: "Restaurante și evenimente" }, slugs: ["aurelia", "conacul-brumarel", "strada-grill", "akropolis"] },
  {
    id: "services",
    label: { de: "Dienstleistungen", en: "Services", ro: "Servicii" },
    slugs: ["studio-lumen", "forja-fitness", "notariat-avalon", "birou-notarial-cervin", "aurum-amanet", "zambet-mare", "atelierul-suvitelor", "respiro", "clubul-curiosilor"],
  },
] satisfies { id: string; label: L; slugs: string[] }[];
