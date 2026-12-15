import type { NextConfig } from "next";
import { BASE_PATH } from "./data/profile";

const nextConfig: NextConfig = {
  // Fully static site: `npm run build` writes plain HTML/CSS/JS into /out.
  output: "export",
  trailingSlash: true,
  // The site lives under a sub-path (default /portfolio-de, from NEXT_PUBLIC_SITE_URL).
  basePath: BASE_PATH || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: BASE_PATH },
  // Screenshots are pre-optimized by `npm run images`.
  images: { unoptimized: true },
  // Lets a phone on the same Wi-Fi open the dev server: `npm run dev -- -H 0.0.0.0`.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  experimental: {
    // Three root layouts (DE, EN, RO), so the 404 page lives in app/global-not-found.tsx.
    globalNotFound: true,
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
