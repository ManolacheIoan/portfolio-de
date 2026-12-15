import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";

// Display: Bricolage Grotesque (titles). Body: Geist. Labels and small details: Geist Mono.
// All include German umlauts and Romanian diacritics (latin-ext). Self-hosted by next/font at build time.
const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  axes: ["opsz", "wdth"],
  display: "swap",
});
const sans = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono", display: "swap" });

export const fontVars = `${display.variable} ${sans.variable} ${mono.variable}`;
