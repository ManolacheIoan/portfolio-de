// Screenshots of the built site (served by scripts/serve.mjs) for visual checks.
//   node scripts/screens.mjs <out-dir> <path> [<path>…] [--phone] [--full] [--dark] [--reduce]
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium, devices } from "playwright";

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const [outDir, ...pages] = args.filter((a) => !a.startsWith("--"));
const origin = process.env.ORIGIN ?? "http://localhost:4180";
const base = process.env.BASE_PATH ?? "/portfolio-de";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({
  ...(flags.has("--phone") ? devices["Pixel 7"] : { viewport: { width: 1440, height: 900 } }),
  colorScheme: flags.has("--dark") ? "dark" : "light",
  reducedMotion: flags.has("--reduce") ? "reduce" : "no-preference",
});
for (const p of pages) {
  const page = await ctx.newPage();
  await page.goto(`${origin}${base}${p}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  if (flags.has("--full")) {
    // Scroll through once so every reveal animation has run.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(800);
  } else await page.waitForTimeout(2800);
  const name = `${flags.has("--phone") ? "phone" : "desktop"}${flags.has("--dark") ? "-dark" : ""}${p.replace(/\//g, "_") || "_"}.png`;
  await page.screenshot({ path: path.join(outDir, name), fullPage: flags.has("--full") });
  console.log(name);
  await page.close();
}
await browser.close();
