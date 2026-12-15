import type { Lang } from "../lib/i18n";

/**
 * Impressum and Datenschutz: DRAFTS. Text in [square brackets] is missing data and is
 * highlighted on the page. The German version is the one that counts; EN and RO are translations.
 * See README → "Vor der Veröffentlichung".
 */
type Block = { h: string; p: string[] };
type Doc = Record<Lang, Block[]>;

const NAME = "Ioan Manolache";
const EMAIL = "ioan.manolache.dev@gmail.com";

export const imprint: Doc = {
  de: [
    {
      h: "Angaben gemäß § 5 DDG",
      p: [NAME, "[Straße und Hausnummer]", "[Postleitzahl und Ort]", "[Land]"],
    },
    { h: "Kontakt", p: [`E-Mail: ${EMAIL}`] },
    {
      h: "Verantwortlich für den Inhalt",
      p: [`${NAME}, Anschrift wie oben.`],
    },
    {
      h: "Art der Website",
      p: [
        "Private Bewerbungs-Website. Es werden keine Waren oder Dienstleistungen angeboten. Die gezeigten Projekte sind eigene Prototypen ohne echte Kunden.",
      ],
    },
    {
      h: "Haftung für Links",
      p: [
        "Diese Website enthält Links zu externen Websites (z. B. GitHub, LinkedIn). Für deren Inhalte sind ausschließlich die jeweiligen Betreiber verantwortlich.",
      ],
    },
  ],
  en: [
    { h: "Information under § 5 DDG (German Digital Services Act)", p: [NAME, "[Street and number]", "[Postcode and city]", "[Country]"] },
    { h: "Contact", p: [`Email: ${EMAIL}`] },
    { h: "Responsible for the content", p: [`${NAME}, address as above.`] },
    {
      h: "Type of website",
      p: ["Private application website. No goods or services are offered. The projects shown are my own prototypes without real clients."],
    },
    {
      h: "Liability for links",
      p: ["This website links to external websites (e.g. GitHub, LinkedIn). Their operators alone are responsible for their content."],
    },
  ],
  ro: [
    { h: "Date conform § 5 DDG (legea germană a serviciilor digitale)", p: [NAME, "[Strada și numărul]", "[Cod poștal și localitate]", "[Țara]"] },
    { h: "Contact", p: [`Email: ${EMAIL}`] },
    { h: "Responsabil pentru conținut", p: [`${NAME}, adresa de mai sus.`] },
    {
      h: "Tipul site-ului",
      p: ["Site privat de candidatură. Nu se oferă produse sau servicii. Proiectele prezentate sunt prototipuri proprii, fără clienți reali."],
    },
    {
      h: "Răspunderea pentru linkuri",
      p: ["Site-ul conține linkuri spre site-uri externe (de ex. GitHub, LinkedIn). Pentru conținutul lor răspund exclusiv operatorii acestora."],
    },
  ],
};

export const privacy: Doc = {
  de: [
    {
      h: "1. Verantwortlicher",
      p: [`${NAME}, [Straße und Hausnummer], [Postleitzahl und Ort], [Land]. E-Mail: ${EMAIL}`],
    },
    {
      h: "2. Hosting",
      p: [
        "Diese Website wird als statische Seite bei [Hosting-Anbieter, z. B. GitHub Pages (GitHub Inc., USA)] bereitgestellt. Beim Aufruf verarbeitet der Anbieter technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und Browser-Informationen in Server-Logfiles.",
        "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren und stabilen Bereitstellung). [Angaben zur Speicherdauer und zur Übermittlung in Drittländer beim gewählten Anbieter ergänzen.]",
      ],
    },
    {
      h: "3. Keine Cookies, kein Tracking",
      p: [
        "Diese Website setzt keine Cookies und verwendet keine Analyse- oder Werbedienste. Schriften werden von dieser Website selbst geladen, nicht von Drittanbietern.",
        "Wenn Sie zwischen hellem und dunklem Design wechseln, wird nur diese Einstellung im lokalen Speicher Ihres Browsers (localStorage) gespeichert. Sie verlässt Ihr Gerät nicht und kann jederzeit in den Browser-Einstellungen gelöscht werden.",
      ],
    },
    {
      h: "4. Kontakt per E-Mail",
      p: [
        "Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre Angaben nur, um Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Die Daten werden gelöscht, wenn sie dafür nicht mehr nötig sind. Für den E-Mail-Empfang nutze ich [E-Mail-Anbieter].",
      ],
    },
    {
      h: "5. Externe Links",
      p: [
        "Links zu GitHub, LinkedIn und Demo-Websites öffnen fremde Seiten. Erst beim Anklicken werden Daten an diese Anbieter übertragen; dort gelten deren Datenschutzerklärungen.",
      ],
    },
    {
      h: "6. Ihre Rechte",
      p: [
        "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren.",
      ],
    },
    { h: "Stand", p: ["[Datum der Veröffentlichung]"] },
  ],
  en: [
    { h: "1. Controller", p: [`${NAME}, [Street and number], [Postcode and city], [Country]. Email: ${EMAIL}`] },
    {
      h: "2. Hosting",
      p: [
        "This website is served as a static site by [hosting provider, e.g. GitHub Pages (GitHub Inc., USA)]. When you visit it, the provider processes technically necessary data such as IP address, date and time, the page requested and browser information in server log files.",
        "The legal basis is Art. 6(1)(f) GDPR (legitimate interest in a secure and stable service). [Add the storage period and any transfer to third countries for the chosen provider.]",
      ],
    },
    {
      h: "3. No cookies, no tracking",
      p: [
        "This website sets no cookies and uses no analytics or advertising services. Fonts are loaded from this website itself, not from third parties.",
        "If you switch between the light and dark theme, only that setting is saved in your browser's local storage (localStorage). It does not leave your device and can be deleted at any time in your browser settings.",
      ],
    },
    {
      h: "4. Contact by email",
      p: [
        "If you email me, I process your details only to answer your request (Art. 6(1)(b) or (f) GDPR). The data is deleted when it is no longer needed for that. I receive email through [email provider].",
      ],
    },
    {
      h: "5. External links",
      p: ["Links to GitHub, LinkedIn and demo websites open other sites. Data is only sent to those providers when you click; their privacy policies apply there."],
    },
    {
      h: "6. Your rights",
      p: [
        "You have the right of access, rectification, erasure, restriction of processing, data portability and objection (Art. 15–21 GDPR). You can also lodge a complaint with a data protection supervisory authority.",
      ],
    },
    { h: "Last updated", p: ["[Date of publication]"] },
  ],
  ro: [
    { h: "1. Operator", p: [`${NAME}, [Strada și numărul], [Cod poștal și localitate], [Țara]. Email: ${EMAIL}`] },
    {
      h: "2. Găzduire",
      p: [
        "Site-ul este servit ca site static de [furnizorul de găzduire, de ex. GitHub Pages (GitHub Inc., SUA)]. La accesare, furnizorul prelucrează date tehnice necesare, precum adresa IP, data și ora, pagina accesată și informații despre browser, în fișierele de log ale serverului.",
        "Temeiul legal este art. 6 alin. (1) lit. f GDPR (interes legitim pentru funcționarea sigură și stabilă). [Completați durata de stocare și eventualul transfer în țări terțe pentru furnizorul ales.]",
      ],
    },
    {
      h: "3. Fără cookie-uri, fără urmărire",
      p: [
        "Site-ul nu folosește cookie-uri și nici servicii de analiză sau publicitate. Fonturile se încarcă de pe acest site, nu de la terți.",
        "Dacă schimbați între tema luminoasă și cea întunecată, doar această setare se salvează în memoria locală a browserului (localStorage). Nu părăsește dispozitivul și poate fi ștearsă oricând din setările browserului.",
      ],
    },
    {
      h: "4. Contact prin email",
      p: [
        "Dacă îmi scrieți un email, folosesc datele doar ca să vă răspund (art. 6 alin. (1) lit. b sau f GDPR). Datele se șterg când nu mai sunt necesare pentru asta. Primesc emailurile prin [furnizorul de email].",
      ],
    },
    {
      h: "5. Linkuri externe",
      p: ["Linkurile spre GitHub, LinkedIn și site-urile demo deschid alte site-uri. Date ajung la acești furnizori doar când dați click; acolo se aplică politicile lor."],
    },
    {
      h: "6. Drepturile dumneavoastră",
      p: [
        "Aveți dreptul de acces, rectificare, ștergere, restricționarea prelucrării, portabilitatea datelor și opoziție (art. 15–21 GDPR). De asemenea, puteți depune o plângere la o autoritate de supraveghere a protecției datelor.",
      ],
    },
    { h: "Ultima actualizare", p: ["[Data publicării]"] },
  ],
};
