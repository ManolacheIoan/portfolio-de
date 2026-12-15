import { profile } from "@/data/profile";
import { paths, type Lang } from "@/lib/i18n";
import { absolute } from "@/lib/asset";

/** schema.org Person data. */
export function PersonJsonLd({ lang }: { lang: Lang }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: absolute(paths.home(lang)),
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressCountry: "RO" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universitatea „Dunărea de Jos” din Galați", sameAs: "https://www.ugal.ro" },
    knowsLanguage: ["ro", "en", "de"],
    sameAs: Object.values(profile.socials),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
