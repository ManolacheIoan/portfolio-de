import type { Metadata } from "next";
import "./globals.css";
import { fontVars } from "@/lib/fonts";
import { ThemeScript } from "@/components/ThemeScript";
import { ui } from "@/data/ui";
import { langs, paths } from "@/lib/i18n";
import { asset } from "@/lib/asset";

// 404 for any unknown URL, in all three languages (it sits outside the DE/EN/RO layouts).
export const metadata: Metadata = {
  title: "404 · Ioan Manolache",
  robots: { index: false, follow: false },
  icons: { icon: [{ url: asset("/icon.svg"), type: "image/svg+xml" }] },
};

export default function GlobalNotFound() {
  return (
    <html lang="de" className={fontVars} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="antialiased">
        <main className="container-x flex min-h-[100svh] flex-col justify-center py-20">
          <p className="t-label fade-up text-accent-fg">404</p>
          <h1 className="t-display fade-up mt-6 text-[clamp(3.2rem,11vw,9rem)]" style={{ ["--d" as string]: "0.08s" }}>
            {ui.de.notFound.title}
            <span className="text-accent-fg">.</span>
          </h1>
          <ul className="fade-up mt-6 grid gap-1 text-ink-2" style={{ ["--d" as string]: "0.16s" }}>
            {langs.map((l) => (
              <li key={l} lang={l}>
                {ui[l].notFound.text}
              </li>
            ))}
          </ul>
          <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ ["--d" as string]: "0.24s" }}>
            {langs.map((l, i) => (
              <a key={l} href={asset(paths.home(l))} lang={l} hrefLang={l} className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}>
                {ui[l].notFound.back}
              </a>
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
