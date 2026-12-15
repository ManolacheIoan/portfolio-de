import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { langs, paths } from "../lib/i18n";

// Automatic accessibility check (axe, WCAG 2.2 A and AA) on every page type, in every language,
// on phone and desktop, in light and dark theme.
// Reduced motion (which the site honours) turns off the fade-in animations, so axe checks the
// final colours instead of text that is still half transparent.
test.use({ reducedMotion: "reduce" });

const pageTypes = {
  home: paths.home,
  projects: paths.projects,
  featured: (l: (typeof langs)[number]) => paths.project(l, "santier-plus"),
  tapmenu: (l: (typeof langs)[number]) => paths.project(l, "tapmenu"),
  demo: (l: (typeof langs)[number]) => paths.project(l, "temelia"),
  imprint: paths.imprint,
  privacy: paths.privacy,
};

for (const scheme of ["light", "dark"] as const) {
  for (const lang of langs) {
    for (const [name, pathOf] of Object.entries(pageTypes)) {
      test(`axe ${scheme}: ${lang} ${name}`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.goto(`.${pathOf(lang)}`);
        await page.evaluate(() => document.fonts.ready);
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      });
    }
  }
}

test("axe: 404 page", async ({ page }) => {
  await page.goto("./gibt-es-nicht/");
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});
