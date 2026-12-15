// Builds the one-page CV (German or English) as PDF from the same data as the site.
//
//   node scripts/cv.mjs                      → public/cv/*.pdf for DE and EN (no phone number)
//   CV_PHONE="+40 …" node scripts/cv.mjs --out-dir ../somewhere --suffix -mit-Telefon
//
// The phone number is never stored in the repo: it only comes from CV_PHONE.
// Also writes a PNG preview next to each PDF when --preview is passed.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { chromium } from "playwright";
import { profile, SITE_URL } from "../data/profile.ts";
import { cv } from "../data/cv.ts";
import { education, languages } from "../data/sections.ts";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const outDir = path.resolve(root, arg("--out-dir", "public/cv"));
const suffix = arg("--suffix", "");
const only = arg("--lang", null);
const preview = args.includes("--preview");
const phone = process.env.CV_PHONE?.trim() || "";

const files = { de: "Lebenslauf-Ioan-Manolache", en: "CV-Ioan-Manolache-EN" };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

async function photoDataUrl() {
  const buf = await sharp(path.join(root, "public", profile.photo.replace(/^\//, "")))
    .resize(420, 525, { fit: "cover", position: "attention" })
    .jpeg({ quality: 84 })
    .toBuffer();
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

function html(lang, photo) {
  const h = cv.headings[lang];
  const portfolio = lang === "de" ? SITE_URL : `${SITE_URL}/en`;
  const contact = [
    esc(profile.country[lang]),
    `<a href="mailto:${profile.email}">${esc(profile.email)}</a>`,
    phone ? `<a href="tel:${phone.replace(/\s/g, "")}">${esc(phone)}</a>` : null,
  ].filter(Boolean);
  const links = [
    `<a href="${portfolio}">${esc(bare(portfolio))}</a>`,
    `<a href="${profile.socials.linkedin}">${esc(bare(profile.socials.linkedin))}</a>`,
    `<a href="${profile.socials.github}">${esc(bare(profile.socials.github))}</a>`,
  ];
  const row = (when, body) => `<div class="row"><div class="when">${when}</div><div class="what">${body}</div></div>`;

  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<title>${esc(cv.title[lang])} · ${esc(profile.name)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@500&family=Bricolage+Grotesque:opsz,wght@12..96,600&display=block&subset=latin-ext" rel="stylesheet">
<style>
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 210mm; height: 297mm; }
body { font: 9.2pt/1.42 Geist, "Helvetica Neue", Arial, sans-serif; color: #1d2529; padding: 13mm 15mm 11mm; position: relative; overflow: hidden; }
a { color: inherit; text-decoration: none; }
.line { position: absolute; left: 0; right: 0; top: 0; height: 30mm; z-index: -1; }
header { display: grid; grid-template-columns: 1fr 31mm; gap: 8mm; align-items: end; }
.kicker { font: 500 7.4pt/1 "Geist Mono", ui-monospace, monospace; letter-spacing: .14em; text-transform: uppercase; color: #a4592a; }
h1 { font: 600 25pt/1.05 "Bricolage Grotesque", Geist, sans-serif; letter-spacing: -.02em; margin: 2.2mm 0 1.6mm; color: #10171a; }
.role { font-size: 10.4pt; font-weight: 500; color: #2b3a41; }
.headline { font-size: 9.6pt; color: #4d5b61; margin-top: .6mm; }
.contact { margin-top: 3.2mm; display: flex; flex-wrap: wrap; gap: .8mm 3.4mm; font-size: 8.4pt; color: #2b3a41; }
.contact span + span::before { content: "·"; margin-right: 3.4mm; color: #a4592a; }
.contact.tight { margin-top: .8mm; }
.photo { width: 31mm; height: 38.75mm; border-radius: 2.4mm; object-fit: cover; display: block; box-shadow: 0 0 0 .35mm #d9dfe2; }
.avail { margin: 5mm 0 1mm; padding: 2.2mm 3.4mm; border-left: .9mm solid #c9773f; background: #f6efe8; font-weight: 500; font-size: 9pt; color: #3b2a1f; }
section { margin-top: 4.1mm; }
h2 { font: 500 7.6pt/1 "Geist Mono", ui-monospace, monospace; letter-spacing: .14em; text-transform: uppercase; color: #a4592a; display: flex; align-items: center; gap: 2.5mm; margin-bottom: 2mm; }
h2::after { content: ""; flex: 1; height: .25mm; background: linear-gradient(90deg, #c9773f66, #c9d2d6 40%); }
.row { display: grid; grid-template-columns: 31mm 1fr; gap: 4mm; margin-top: 1.5mm; }
.row:first-of-type { margin-top: 0; }
.when { font: 500 7.8pt/1.6 "Geist Mono", ui-monospace, monospace; color: #6b787d; }
.what b { font-weight: 600; color: #10171a; }
.muted { color: #5a676c; }
p.note { color: #5a676c; font-size: 8.4pt; margin-bottom: 1.4mm; }
ul.proj { list-style: none; }
ul.proj li { position: relative; padding-left: 3.6mm; margin-top: .9mm; }
ul.proj li::before { content: ""; position: absolute; left: 0; top: 1.7mm; width: 1.5mm; height: 1.5mm; border-radius: 50%; border: .3mm solid #c9773f; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0 8mm; }
.lang { display: grid; grid-template-columns: 22mm 1fr; gap: 2mm; align-items: center; margin-top: 1.1mm; }
.meter { display: flex; gap: .8mm; }
.meter i { width: 4.2mm; height: 1.3mm; border-radius: .6mm; background: #dfe4e6; }
.meter i.on { background: #c9773f; }
.lang small { color: #5a676c; font-size: 8pt; margin-left: 1.5mm; }
footer { position: absolute; left: 15mm; right: 15mm; bottom: 8mm; font-size: 7.4pt; color: #8a969a; display: flex; justify-content: space-between; }
</style></head><body>
<svg class="line" viewBox="0 0 210 30" preserveAspectRatio="none" aria-hidden="true">
  <path d="M-2 9 Q 52 19 105 9 T 212 9" fill="none" stroke="#c9773f" stroke-opacity=".28" stroke-width=".35"/>
  <path d="M-2 12.5 Q 52 22.5 105 12.5 T 212 12.5" fill="none" stroke="#5f7d8c" stroke-opacity=".18" stroke-width=".3"/>
</svg>
<header>
  <div>
    <div class="kicker">${esc(cv.title[lang])}</div>
    <h1>${esc(profile.name)}</h1>
    <div class="role">${esc(cv.role[lang])}</div>
    <div class="headline">${esc(profile.headline[lang]).replace(": ", ":<br>")}</div>
    <div class="contact">${contact.map((c) => `<span>${c}</span>`).join("")}</div>
    <div class="contact">${links.slice(0, 2).map((c) => `<span>${c}</span>`).join("")}</div>
    <div class="contact tight">${links.slice(2).map((c) => `<span>${c}</span>`).join("")}</div>
  </div>
  <img class="photo" src="${photo}" alt="">
</header>
<div class="avail">${esc(profile.availability[lang])} · ${esc(lang === "de" ? "Langfristige Stelle in Deutschland" : "Long-term position in Germany")}</div>

<section><h2>${h.profile}</h2><p>${esc(cv.profile[lang])}</p></section>

<section><h2>${h.education}</h2>
${education
  .map((e) =>
    row(
      esc(e.period),
      `<b>${esc(e.degree[lang])} · ${esc(e.program[lang])}</b><br><span class="muted">${esc(e.school[lang])} · ${esc(e.note[lang])}</span>${
        e.thesis ? `<br><span class="muted">${lang === "de" ? "Abschlussarbeit" : "Thesis"}: ${esc(e.thesis.title[lang])}</span>` : ""
      }`,
    ),
  )
  .join("")}
</section>

<section><h2>${h.experience}</h2>
${row(esc(cv.internship.period[lang]), `<b>${esc(cv.internship.title[lang])}</b><br><span class="muted">${esc(cv.internship.text[lang])}</span>`)}
</section>

<section><h2>${h.projects}</h2>
<p class="note">${esc(cv.projectsNote[lang])}</p>
<ul class="proj">${cv.projects.map((p) => `<li><b>${esc(p.name)}</b>: ${esc(p[lang])}</li>`).join("")}</ul>
<p class="note" style="margin-top:1.4mm">${esc(cv.moreProjects[lang])}</p>
</section>

<div class="grid2">
<section><h2>${h.skills}</h2>
${cv.skills.map((s) => `<div style="margin-top:1mm"><b>${esc(s.label[lang])}:</b> ${esc(s.value[lang])}</div>`).join("")}
</section>
<section><h2>${h.languages}</h2>
${languages
  .map(
    (l) =>
      `<div class="lang"><b>${esc(l.name[lang])}</b><div class="meter">${[1, 2, 3, 4, 5, 6]
        .map((n) => `<i class="${n <= l.meter ? "on" : ""}"></i>`)
        .join("")}<small>${esc(l.level[lang])}${l.note ? ` · ${esc(l.note[lang])}` : ""}</small></div></div>`,
  )
  .join("")}
</section>
</div>

<section><h2>${h.interests}</h2><p>${esc(profile.fields[lang])}</p></section>
<section><h2>${h.ready}</h2><p>${esc(cv.ready[lang])}</p></section>

<footer><span>${esc(profile.name)} · ${esc(cv.title[lang])}</span><span>${esc(bare(portfolio))}</span></footer>
</body></html>`;
}

const browser = await chromium.launch();
try {
  const photo = await photoDataUrl();
  await mkdir(outDir, { recursive: true });
  for (const lang of only ? [only] : ["de", "en"]) {
    const page = await browser.newPage();
    await page.setContent(html(lang, photo), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.body.scrollHeight > document.body.clientHeight + 1);
    if (overflow) throw new Error(`CV ${lang} is longer than one page`);
    const file = path.join(outDir, `${files[lang]}${suffix}.pdf`);
    await page.pdf({ path: file, format: "A4", printBackground: true, pageRanges: "1" });
    if (preview) {
      await page.setViewportSize({ width: 794, height: 1123 });
      await page.screenshot({ path: file.replace(/\.pdf$/, ".png"), fullPage: false });
    }
    console.log(`✓ ${path.relative(process.cwd(), file)}${phone ? " (with phone)" : ""}`);
    await page.close();
  }
} finally {
  await browser.close();
}
