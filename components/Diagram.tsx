import type { Lang } from "@/lib/i18n";
import { ui } from "@/data/ui";

/** TapMenu has no interface yet: this shows its flow (QR → order → kitchen → waiter → bill). */
export function Diagram({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const steps = ui[lang].project.tapmenu;
  return (
    <div role="img" aria-label={`${ui[lang].project.diagramAlt}: ${steps.join(" → ")}`} className="relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-2">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{ backgroundImage: "radial-gradient(var(--line-strong) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      <ol className={`relative grid w-[86%] max-w-2xl ${compact ? "gap-1.5" : "gap-2.5 sm:gap-3 md:gap-4"}`} aria-hidden="true">
        {steps.map((step, i) => (
          <li
            key={step}
            className="flex items-center gap-3 rounded-full border border-line-strong bg-bg/85 px-3 py-1.5 backdrop-blur sm:px-4 sm:py-2"
            style={{ marginLeft: `${i * (compact ? 5 : 6)}%` }}
          >
            <span className="t-label grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-[0.65rem] text-on-accent">{i + 1}</span>
            <span className={`truncate font-medium ${compact ? "text-xs sm:text-sm" : "text-sm sm:text-base md:text-lg"}`}>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
