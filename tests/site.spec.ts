import { expect, test, type Page } from "@playwright/test";
import { langs, paths, type Lang } from "../lib/i18n";
import { ui } from "../data/ui";
import { featuredProjects, demoProjects, demoSectors, projects } from "../data/projects";
import { profile } from "../data/profile";

// End-to-end checks in all three languages, on phone and desktop (see playwright.config.ts).
// Paths are relative to the base URL (…/portfolio-de/), so "./" is the German home page.
const rel = (p: string) => `.${p}`;
const BASE = new URL(process.env.BASE_PATH ?? "/portfolio-de", "http://x").pathname.replace(/\/$/, "");

test.use({ reducedMotion: "reduce" });

const homeSections = ["top", "about", "interests", "strengths", "ready", "team", "studies", "journey", "projects", "languages", "contact"];

async function noConsoleErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  return errors;
}

for (const lang of langs) {
  const t = ui[lang];

  test.describe(`${lang.toUpperCase()}`, () => {
    test("home: language, title, all sections, no errors", async ({ page }) => {
      const errors = await noConsoleErrors(page);
      const res = await page.goto(rel(paths.home(lang)));
      expect(res?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page).toHaveTitle(/Ioan Manolache/);
      await expect(page.locator("h1")).toContainText("Manolache");
      for (const id of homeSections) await expect(page.locator(`#${id}`), id).toHaveCount(1);
      // Every section title is visible (nothing stuck at opacity 0).
      for (const id of homeSections.filter((s) => s !== "top")) {
        const h = page.locator(`#${id}-title`);
        await h.scrollIntoViewIfNeeded();
        await expect(h, id).toBeVisible();
        expect(Number(await h.evaluate((el) => getComputedStyle(el.closest("[data-reveal]") ?? el).opacity)), id).toBe(1);
      }
      await expect(page.getByText(profile.message[lang]).first()).toBeVisible();
      // Screen readers: the h1 is just the name, and the headline is read once.
      await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(profile.name);
      const hero = await page.locator("#top").ariaSnapshot();
      expect(hero.split(profile.name).length - 1, "name once in the hero").toBe(1);
      expect(hero.split(profile.headline[lang].split(": ")[1]).length - 1, "headline once").toBe(1);
      const banner = await page.locator("header").first().ariaSnapshot();
      expect(banner.split(profile.name).length - 1, "name once in the header").toBe(1);
      await page.waitForLoadState("networkidle");
      expect(errors).toEqual([]);
    });

    test("SEO: noindex, canonical, hreflang for all languages", async ({ page }) => {
      await page.goto(rel(paths.home(lang)));
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toMatch(new RegExp(`${BASE}${paths.home(lang).replace(/\//g, "\\/")}$`));
      for (const l of [...langs, "x-default"]) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${l}"]`), l).toHaveCount(1);
      }
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", new RegExp(`og-${lang}\\.png$`));
    });

    test("language switch keeps the page (home, projects, project, legal)", async ({ page }) => {
      const slug = featuredProjects[0].slug;
      const pages: ((l: Lang) => string)[] = [paths.home, paths.projects, (l) => paths.project(l, slug), paths.imprint, paths.privacy];
      for (const pathOf of pages) {
        await page.goto(rel(pathOf(lang)));
        for (const to of langs.filter((l) => l !== lang)) {
          const link = page.locator(`header a[hreflang="${to}"]`);
          await expect(link).toBeVisible();
          await expect(link).toHaveAttribute("href", `${BASE}${pathOf(to)}`);
        }
      }
      // And it really navigates.
      await page.goto(rel(paths.project(lang, slug)));
      const to = lang === "de" ? "en" : "de";
      await page.locator(`header a[hreflang="${to}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${paths.project(to, slug)}$`));
      await expect(page.locator("html")).toHaveAttribute("lang", to);
    });

    test("demo filter on the home page", async ({ page }) => {
      await page.goto(rel(paths.home(lang)));
      const group = page.getByRole("group", { name: t.projects.filterLabel });
      const cards = page.locator("#projects ul").last().locator("> li");
      await expect(cards).toHaveCount(demoProjects.length);
      const sector = demoSectors[1];
      await group.getByRole("button", { name: new RegExp(sector.label[lang]) }).click();
      await expect(cards).toHaveCount(sector.slugs.length);
      await expect(group.getByRole("button", { name: new RegExp(sector.label[lang]) })).toHaveAttribute("aria-pressed", "true");
    });

    test("projects page: all projects and filters", async ({ page }) => {
      await page.goto(rel(paths.projects(lang)));
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      const group = page.getByRole("group", { name: t.projects.filterLabel });
      await expect(page.getByText(t.projects.count(projects.length))).toBeVisible();
      await group.getByRole("button", { name: new RegExp(`^${t.projects.demo}`) }).click();
      await expect(page.getByText(t.projects.count(demoProjects.length))).toBeVisible();
      await group.getByRole("button", { name: new RegExp(`^${t.projects.apps}`) }).click();
      await expect(page.getByText(t.projects.count(projects.length - demoProjects.length))).toBeVisible();
    });

    test("every project page opens in this language", async ({ page }) => {
      for (const p of projects) {
        const res = await page.goto(rel(paths.project(lang, p.slug)));
        expect(res?.status(), p.slug).toBe(200);
        await expect(page.locator("h1"), p.slug).toContainText(p.name);
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
      }
    });

    test("private repos say 'code on request' and have no repo link", async ({ page }) => {
      const onRequest = { de: "Code auf Anfrage", en: "Code on request", ro: "Cod la cerere" }[lang];
      const priv = projects.filter((x) => x.links?.some((l) => !("href" in l)));
      expect(priv.length).toBeGreaterThan(0);
      for (const p of priv) {
        await page.goto(rel(paths.project(lang, p.slug)));
        await expect(page.locator("main"), p.slug).toContainText(onRequest);
      }
    });

    test("CV links point to existing PDFs", async ({ page, request }) => {
      await page.goto(rel(paths.home(lang)));
      const hrefs = await page.locator('a[href$=".pdf"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute("href")!))]);
      expect(hrefs.length).toBeGreaterThan(0);
      for (const h of hrefs) {
        const r = await request.get(`http://localhost:4180${h}`);
        expect(r.status(), h).toBe(200);
        expect(r.headers()["content-type"], h).toContain("pdf");
      }
    });

    test("contact: email, LinkedIn, GitHub; no phone number", async ({ page }) => {
      await page.goto(rel(paths.home(lang)));
      const contact = page.locator("#contact");
      await expect(contact.locator(`a[href="mailto:${profile.email}"]`).first()).toBeVisible();
      await expect(contact.locator(`a[href="${profile.socials.linkedin}"]`)).toHaveCount(1);
      await expect(contact.locator(`a[href="${profile.socials.github}"]`)).toHaveCount(1);
      expect(await page.locator('a[href^="tel:"]').count()).toBe(0);
      expect(await page.locator("body").innerText()).not.toMatch(/\+\d{2}[\s\d]{8,}/);
    });

    test("imprint: name and email, no placeholders or draft note; privacy still marked", async ({ page }) => {
      let res = await page.goto(rel(paths.imprint(lang)));
      expect(res?.status()).toBe(200);
      const main = page.locator("main");
      await expect(main).toContainText(profile.name);
      await expect(main).toContainText(profile.email);
      await expect(page.locator("main mark")).toHaveCount(0);
      const text = await main.innerText();
      expect(text).not.toMatch(/\[|wie oben|as above|de mai sus/);
      expect(text).not.toContain(t.legal.draftNote);
      expect(text).not.toContain(t.legal.draft);
      res = await page.goto(rel(paths.privacy(lang)));
      expect(res?.status()).toBe(200);
      await expect(page.locator("mark").first()).toBeVisible();
    });
  });
}

test("mobile menu opens, links work, Escape closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone only");
  for (const lang of langs) {
    const t = ui[lang];
    await page.goto(rel(paths.home(lang)));
    // The language switch is visible on phones too.
    await expect(page.locator('header a[hreflang="de"]')).toBeVisible();
    const btn = page.getByRole("button", { name: t.menu });
    await btn.click();
    const menu = page.getByRole("dialog", { name: t.menu });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("link", { name: new RegExp(t.nav.projects) })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await btn.click();
    await page.getByRole("dialog").getByRole("link", { name: new RegExp(t.nav.contact) }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.locator("#contact-title")).toBeInViewport();
  }
});

test("desktop nav jumps to sections", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop only");
  await page.goto("./");
  await page.locator("header nav").getByRole("link", { name: ui.de.nav.journey }).click();
  await expect(page.locator("#journey-title")).toBeInViewport();
});

test("unknown page: 404 in all three languages", async ({ page }) => {
  const res = await page.goto("./gibt-es-nicht/");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText(ui.de.notFound.title);
  for (const l of langs) {
    await expect(page.getByText(ui[l].notFound.text)).toBeVisible();
    await expect(page.locator(`a[hreflang="${l}"]`)).toHaveAttribute("href", `${BASE}${paths.home(l)}`);
  }
});

test("robots.txt allows crawling, sitemap lists all languages", async ({ request }) => {
  const robots = await (await request.get("http://localhost:4180" + BASE + "/robots.txt")).text();
  expect(robots).toMatch(/Allow: \//);
  expect(robots).not.toMatch(/Disallow: \/\s*$/m);
  const sitemap = await (await request.get("http://localhost:4180" + BASE + "/sitemap.xml")).text();
  for (const l of langs) expect(sitemap).toContain(paths.projects(l));
});
