// Checks the translations in data/*.ts:
// - every text object with de/en/ro has all three, and none is empty
// - ui.de, ui.en and ui.ro have exactly the same keys (functions must return text)
// - the CV only names projects that exist on the site
// - the built pages contain no leftover markers (TODO, undefined, [object Object], NaN)
//   and each language's pages carry the right <html lang>
// Run:  node --no-warnings scripts/check-i18n.mjs   (the page checks need `npm run build` first)
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const langs = ["de", "en", "ro"];
const problems = [];

const modules = {};
for (const f of (await readdir("data")).filter((f) => f.endsWith(".ts"))) {
  modules[f] = await import(join(process.cwd(), "data", f));
}

const isText = (v) => (typeof v === "string" ? v.trim() !== "" : Array.isArray(v) ? v.length > 0 && v.every(isText) : false);

function walk(v, where, seen = new Set()) {
  if (!v || typeof v !== "object" || seen.has(v)) return;
  seen.add(v);
  const keys = Object.keys(v);
  const langKeys = keys.filter((k) => langs.includes(k));
  // A text object: has at least one language key and only language-ish keys.
  if (langKeys.length && !Array.isArray(v) && langKeys.every((k) => typeof v[k] === "string" || (Array.isArray(v[k]) && v[k].every((x) => typeof x === "string")))) {
    // The CV exists in German and English only.
    const cvOnly = langKeys.length === 2 && !("ro" in v) && (where.includes("cv.ts") || where.endsWith("profile.cv"));
    for (const l of cvOnly ? ["de", "en"] : langs) {
      if (!(l in v)) problems.push(`${where}: missing "${l}"`);
      else if (!isText(v[l])) problems.push(`${where}.${l}: empty`);
    }
    return;
  }
  for (const k of keys) walk(v[k], `${where}.${k}`, seen);
}
for (const [f, mod] of Object.entries(modules)) for (const [name, v] of Object.entries(mod)) if (name !== "ui") walk(v, `${f}:${name}`);

// ui: same shape in all three languages.
const { ui } = modules["ui.ts"];
function shape(a, b, where) {
  if (typeof a === "function") {
    if (typeof b !== "function") return problems.push(`ui ${where}: function only in one language`);
    for (const n of [0, 1, 2, 5]) if (!isText(String(b(n)))) problems.push(`ui ${where}(${n}): empty`);
    return;
  }
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) return problems.push(`ui ${where}: different type`);
  if (typeof a === "string") return isText(b) || problems.push(`ui ${where}: empty`);
  if (Array.isArray(a)) {
    if (a.length !== b.length) problems.push(`ui ${where}: ${a.length} vs ${b.length} items`);
    return a.forEach((x, i) => shape(x, b[i], `${where}[${i}]`));
  }
  if (a && typeof a === "object") {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (!(k in a) || !(k in b)) problems.push(`ui ${where}.${k}: missing in one language`);
      else shape(a[k], b[k], `${where}.${k}`);
    }
  }
}
for (const l of langs) shape(ui.de, ui[l], l);

// CV ↔ site.
const { cv } = modules["cv.ts"];
const { projects } = modules["projects.ts"];
const names = new Set(projects.map((p) => p.name));
for (const p of cv.projects) if (!names.has(p.name)) problems.push(`cv.ts: project "${p.name}" is not on the site`);
for (const l of ["de", "en"]) {
  for (const n of cv.moreProjects[l].match(/\b[A-Z][A-Za-z]+\b/g) ?? []) {
    if (["Weitere", "More", "Demo", "Websites", "Details", "Portfolio"].includes(n)) continue;
    if (!names.has(n)) problems.push(`cv.ts moreProjects.${l}: "${n}" is not on the site`);
  }
}
const demoCount = projects.filter((p) => p.tier === "demo").length;
for (const l of ["de", "en"]) {
  const m = cv.moreProjects[l].match(/(\d+) Demo/i);
  if (m && Number(m[1]) !== demoCount) problems.push(`cv.ts moreProjects.${l}: says ${m[1]} demo sites, site has ${demoCount}`);
}

// Built pages.
async function* html(dir) {
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = join(dir, e.name);
    if (e.isDirectory() && e.name !== "_next") yield* html(p);
    else if (e.name === "index.html") yield p;
  }
}
let pages = 0;
for await (const file of html("out")) {
  pages++;
  const s = await readFile(file, "utf8");
  const rel = file.slice(4);
  const expected = rel.startsWith("en/") ? "en" : rel.startsWith("ro/") ? "ro" : "de";
  const lang = s.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
  if (lang !== expected) problems.push(`out/${rel}: <html lang="${lang}">, expected ${expected}`);
  const text = s.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  for (const bad of ["undefined", "[object Object]", "NaN", "TODO", "FIXME"]) {
    if (new RegExp(`(^|[^\\w])${bad.replace(/[[\]]/g, "\\$&")}([^\\w]|$)`).test(text)) problems.push(`out/${rel}: contains "${bad}"`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n✗ ${problems.length} translation problem(s)`);
  process.exit(1);
}
console.log(`✓ translations complete (data + ${pages} built pages)`);
