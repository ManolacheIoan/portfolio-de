import { BASE_PATH, SITE_URL } from "@/data/profile";

/** Path of a file in /public, with the base path (plain <img>/<a> don't get it from Next). */
export const asset = (path: string) => `${BASE_PATH}${path}`;

/** Absolute URL of a page path (for canonical, hreflang, Open Graph). */
export const absolute = (path: string) => `${SITE_URL}${path}`;
