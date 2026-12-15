// Social preview images (1200×630) for each language: public/og-de.png, og-en.png, og-ro.png.
//   npm run og
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { chromium } from "playwright";
import { profile } from "../data/profile.ts";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const photo = await sharp(path.join(root, "public/me.jpg")).resize(400, 500, { fit: "cover" }).jpeg({ quality: 85 }).toBuffer();
const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const html = (lang) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,700&family=Geist:wght@400;500&family=Geist+Mono:wght@500&display=block&subset=latin-ext" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#0d1316;color:#eef3f4;font-family:Geist,sans-serif;position:relative;overflow:hidden;padding:64px 72px}
.k{font:500 15px "Geist Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#e9a16c}
h1{font:700 92px/0.92 "Bricolage Grotesque";font-variation-settings:"wdth" 92;letter-spacing:-.03em;margin-top:26px}
h1 b{color:#e9a16c}
.h{font:700 30px/1.2 "Bricolage Grotesque";letter-spacing:-.02em;margin-top:24px;max-width:740px}
.m{font-size:22px;line-height:1.45;color:#c2ced2;margin-top:14px;max-width:640px}
.a{position:absolute;left:72px;bottom:56px;font:500 15px "Geist Mono",monospace;letter-spacing:.1em;text-transform:uppercase;display:flex;gap:10px;align-items:center}
.a i{width:10px;height:10px;border-radius:50%;background:#4fbf6a}
img{position:absolute;right:72px;top:64px;width:300px;height:375px;object-fit:cover;border-radius:20px;border:1px solid rgba(238,243,244,.15)}
svg{position:absolute;left:0;right:0;bottom:0;width:1200px;height:220px}
</style></head><body>
<svg viewBox="0 0 1200 220" preserveAspectRatio="none"><g fill="none" stroke="rgba(238,243,244,.22)" stroke-width="1.2">
<path d="M-20 70 Q600 190 1220 70"/><path d="M-20 98 Q600 214 1220 98"/><path d="M-20 126 Q600 236 1220 126"/></g>
<path d="M-20 70 Q600 190 1220 70" fill="none" stroke="#da8a4f" stroke-width="2.2" stroke-dasharray="90 2000" stroke-dashoffset="-520"/></svg>
<div class="k">${esc({ de: "Bewerbung · Elektro, Energie, Bau", en: "Application · Electrical, energy, construction", ro: "Candidatură · Electrice, energie, construcții" }[lang])}</div>
<h1>${esc(profile.firstName)}<br>${esc(profile.lastName)}<b>.</b></h1>
<div class="h">${esc(profile.headline[lang]).replace(": ", ":<br>")}</div>
<div class="m">${esc(profile.message[lang])}</div>
<div class="a"><i></i>${esc(profile.availability[lang])}</div>
<img src="${src}" alt="">
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const lang of ["de", "en", "ro"]) {
  await page.setContent(html(lang), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, `public/og-${lang}.png`) });
  console.log(`✓ public/og-${lang}.png`);
}
await browser.close();
