import { defineConfig, devices } from "@playwright/test";

/** The tests run against the static build in out/ (run `npm run build` first), served under the base path. */
const PORT = 4180;
const BASE = (process.env.BASE_PATH ?? "/portfolio-de").replace(/\/$/, "");

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}${BASE}/`,
    timezoneId: "Europe/Berlin",
    locale: "de-DE",
    colorScheme: "light",
  },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"] } },
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: {
    command: "node scripts/serve.mjs",
    url: `http://localhost:${PORT}${BASE}/`,
    env: { PORT: String(PORT), BASE_PATH: BASE },
    reuseExistingServer: !process.env.CI,
  },
});
