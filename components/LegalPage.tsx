import { Fragment } from "react";
import { imprint, privacy } from "@/data/legal";
import { ui } from "@/data/ui";
import type { Lang } from "@/lib/i18n";
import { PageTransition } from "./PageTransition";

/** Highlights [missing data] in drafts so it can't be overlooked. */
function Marked({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[.*\]$/.test(p) ? (
          <mark key={i} className="rounded bg-accent/25 px-1 text-ink">
            {p}
          </mark>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

export function LegalPage({ lang, kind }: { lang: Lang; kind: "imprint" | "privacy" }) {
  const t = ui[lang].legal;
  const doc = (kind === "imprint" ? imprint : privacy)[lang];
  // Only the privacy page is still a draft.
  const draft = kind === "privacy";
  return (
    <PageTransition>
      <article className="container-x pb-24 pt-32 sm:pt-40">
        {draft ? (
          <p className="t-label fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-dashed border-accent px-3 py-1.5 text-accent-fg">{t.draft}</p>
        ) : null}
        <h1 className="t-display fade-up block text-[clamp(2.8rem,8vw,6.5rem)]" style={{ ["--d" as string]: "0.08s" }}>
          {kind === "imprint" ? t.imprintTitle : t.privacyTitle}
        </h1>
        {draft ? (
          <p className="fade-up mt-6 max-w-[60ch] text-muted" style={{ ["--d" as string]: "0.14s" }}>
            {t.draftNote}
          </p>
        ) : null}
        <div className="mt-14 grid max-w-3xl gap-10">
          {doc.map((b) => (
            <section key={b.h}>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">{b.h}</h2>
              <div className="mt-3 grid gap-3 text-ink-2">
                {b.p.map((p, i) => (
                  <p key={i}>
                    <Marked text={p} />
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </PageTransition>
  );
}
