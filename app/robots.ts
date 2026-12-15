import type { MetadataRoute } from "next";

// /robots.txt. Crawling is allowed on purpose: every page carries <meta name="robots" content="noindex">
// (see INDEXING in lib/seo.ts), and crawlers only see that tag if they may fetch the page.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
