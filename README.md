# Portfolio DE · Ioan Manolache

Portofoliu pentru candidaturi la firme din Germania: instalații electrice, energie și construcții.
Mesajul central: „Ich fange gern unten an, lerne den Beruf und kann später auch bei Technik und IT helfen.”

Pornit dintr-o copie a portofoliului `johnmnl-portfolio`, cu identitate proprie („Netz”: grafit, cupru, linii de înaltă tensiune).

![Previzualizare](public/og-de.png)

## Limbi și pagini

| | DE (implicit) | EN | RO |
|---|---|---|---|
| Acasă | `/` | `/en/` | `/ro/` |
| Proiecte | `/projekte/` | `/en/projects/` | `/ro/proiecte/` |
| Proiect | `/projekte/<slug>/` | `/en/projects/<slug>/` | `/ro/proiecte/<slug>/` |
| Impressum | `/impressum/` | `/en/legal-notice/` | `/ro/impressum/` |
| Datenschutz | `/datenschutz/` | `/en/privacy/` | `/ro/confidentialitate/` |

Comutatorul DE/EN/RO din antet e vizibil și pe telefon și păstrează pagina curentă.

## Unde sunt textele

Tot conținutul stă în [`data/`](data), în toate trei limbile (o limbă lipsă e eroare de tip):

- `profile.ts`: nume, contact, mesaj, despre mine
- `sections.ts`: interese, ce aduc, disponibilitate, echipă, studii, drum, limbi
- `projects.ts`: cele 30 de proiecte (4 principale, 8 aplicații, 18 demo)
- `ui.ts`: textele interfeței, titluri, metadate
- `legal.ts`: Impressum și Datenschutz (schiță)
- `cv.ts`: texte doar pentru CV (DE și EN)

## Comenzi

```bash
npm run dev          # dezvoltare
npm run build        # site static în out/
npm run serve        # servește out/ sub /portfolio-de pe portul 4180
npm run check        # typecheck + lint + build + linkuri + traduceri + teste e2e
npm run images       # assets/projects/*.png → public/projects/*.webp (640/960/1200)
npm run cv           # CV-urile fără telefon pentru site: public/cv/*.pdf
npm run og           # imaginile de previzualizare og-de/en/ro.png
```

**CV cu telefon (pentru firme, în afara git și a site-ului):** `sh ../portfolio-de-privat/make-cv.sh`. Generează PDF-urile în `~/Proiecte/portfolio-de-privat/`.

## Teste

- `tests/site.spec.ts`: pentru DE, EN și RO, pe telefon și desktop: toate secțiunile vizibile, fără erori în consolă, noindex/canonical/hreflang, comutatorul de limbă păstrează pagina, filtrele, toate cele 30 de pagini de proiect, „Code auf Anfrage”, CV-urile, contact fără telefon, paginile legale, meniul mobil, 404, robots.txt și sitemap.
- `tests/a11y.spec.ts`: axe (WCAG 2.2 AA) pe fiecare tip de pagină × 3 limbi × temă luminoasă și întunecată × telefon și desktop.
- `scripts/check-links.mjs`: fiecare link intern, imagine și ancoră din `out/`.
- `scripts/check-i18n.mjs`: traduceri lipsă sau goale, aceleași chei în `ui`, proiectele din CV există pe site, `lang` corect pe fiecare pagină.

## Înainte de publicare

Site-ul **nu e publicat** și nu are repo pe GitHub.

1. **Impressum și Datenschutz** ([`data/legal.ts`](data/legal.ts)): completează câmpurile marcate cu `[...]`:
   - adresa poștală (stradă și număr, cod poștal și oraș, țară). Pentru §5 DDG trebuie o adresă la care se poate livra.
   - furnizorul de hosting (de ex. GitHub Pages: GitHub Inc., cu transfer în SUA)
   - furnizorul de e-mail
   - cât timp păstrezi e-mailurile primite
   - data publicării
   - eventual un al doilea canal de contact rapid (§5 DDG cere „schnelle elektronische Kontaktaufnahme”; e-mailul de obicei ajunge, dar verifică)
2. **Adresa site-ului:** `NEXT_PUBLIC_SITE_URL` (implicit `https://manolacheioan.github.io/portfolio-de`). Din ea se calculează `basePath`, linkurile canonice și sitemap-ul. Pentru un domeniu propriu: `NEXT_PUBLIC_SITE_URL=https://domeniu.de npm run build`.
3. **Indexare:** acum fiecare pagină are `noindex`. Când vrei să apară în Google, pune `INDEXING = true` în [`lib/seo.ts`](lib/seo.ts). `robots.txt` permite deja accesul crawlerelor, ca să poată vedea eticheta.
4. Regenerează CV-urile și imaginile OG dacă schimbi datele (`npm run cv`, `npm run og`).
5. Rulează `npm run check`.

## Tehnologii

Next.js 16 (App Router, export static) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Playwright + axe
