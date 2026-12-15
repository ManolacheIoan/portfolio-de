"use client";

/** A row of toggle buttons (one selected). */
export function FilterChips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: string; label: string; n?: number }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.id)}
            className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition ${
              on ? "border-ink bg-ink text-bg" : "border-line text-ink-2 hover:border-line-strong hover:text-ink"
            }`}
          >
            {o.label}
            {o.n !== undefined ? <span className="font-mono text-xs opacity-75">{o.n}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
