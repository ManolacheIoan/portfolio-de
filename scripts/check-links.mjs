// Checks every internal link and image in the static build (out/):
// - href/src that start with the base path must point to a file in out/
// - #anchors must exist on the target page
// - no internal link may miss the base path (it would break on GitHub Pages)
// Run after `npm run build`:  node scripts/check-links.mjs
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";

const root = join(process.cwd(), "out");
const base = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://manolacheioan.github.io/portfolio-de").pathname.replace(/\/$/, "");

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== "_next") yield* walk(p);
    } else if (e.name.endsWith(".html")) yield p;
  }
}

const exists = async (p) => stat(p).then(() => true, () => false);
const idsCache = new Map();
async function idsOf(file) {
  if (!idsCache.has(file)) {
    const html = await readFile(file, "utf8");
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
}

async function targetFile(urlPath) {
  const p = decodeURIComponent(urlPath.slice(base.length) || "/");
  const file = join(root, p);
  if (p.endsWith("/")) return (await exists(join(file, "index.html"))) ? join(file, "index.html") : null;
  return (await exists(file)) ? file : null;
}

const problems = [];
let checked = 0;
for await (const file of walk(root)) {
  const html = await readFile(file, "utf8");
  const page = "/" + relative(root, file).replace(/index\.html$/, "");
  const refs = [...html.matchAll(/\s(href|src|srcSet|srcset)="([^"]+)"/g)].flatMap(([, attr, v]) =>
    attr.toLowerCase() === "srcset" ? v.split(",").map((s) => s.trim().split(/\s+/)[0]) : [v],
  );
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(ref) || ref.startsWith("//")) continue;
    checked++;
    if (ref.startsWith("#")) {
      if (ref.length > 1 && !(await idsOf(file)).has(ref.slice(1))) problems.push(`${page}: missing anchor ${ref}`);
      continue;
    }
    if (!ref.startsWith("/")) {
      problems.push(`${page}: relative link ${ref}`);
      continue;
    }
    if (base && !ref.startsWith(base + "/") && ref !== base) {
      problems.push(`${page}: link without base path ${ref}`);
      continue;
    }
    const [path, hash] = ref.split("#");
    const target = await targetFile(path.split("?")[0]);
    if (!target) {
      problems.push(`${page}: broken ${ref}`);
      continue;
    }
    if (hash && target.endsWith(".html") && !(await idsOf(target)).has(hash)) problems.push(`${page}: missing anchor ${ref}`);
  }
}

if (problems.length) {
  console.error([...new Set(problems)].join("\n"));
  console.error(`\n✗ ${problems.length} problem(s) in ${checked} internal links`);
  process.exit(1);
}
console.log(`✓ ${checked} internal links and images OK`);
