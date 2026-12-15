import type { CSSProperties } from "react";

/**
 * Overhead power lines drawn in SVG: lattice pylons and sagging conductors.
 * The conductors draw themselves once (CSS .wire), then a short copper pulse runs along
 * some of them (.pulse). With reduced motion they are simply drawn. Purely decorative.
 */

const H = 400;

/** Lattice pylon centred on cx, standing on the bottom edge. */
function pylonPath(cx: number) {
  const top = 140;
  const leg = (y: number, side: -1 | 1) => cx + side * (8 + (26 * (y - top)) / (H - top));
  const levels = [H, 330, 270, 220, 180, top];
  let d = `M${leg(H, -1)} ${H} L${cx - 8} ${top} L${cx} 108 L${cx + 8} ${top} L${leg(H, 1)} ${H}`;
  // cross braces between the legs
  for (let i = 0; i < levels.length - 1; i++) {
    const a = levels[i];
    const b = levels[i + 1];
    d += ` M${leg(a, -1)} ${a} L${leg(b, 1)} ${b} M${leg(a, 1)} ${a} L${leg(b, -1)} ${b} M${leg(b, -1)} ${b} L${leg(b, 1)} ${b}`;
  }
  // two cross-arms with short insulators
  d += ` M${cx - 62} 160 L${cx + 62} 160 M${cx - 46} 200 L${cx + 46} 200`;
  for (const [x, y] of [
    [cx - 60, 160],
    [cx + 60, 160],
    [cx - 44, 200],
    [cx + 44, 200],
  ])
    d += ` M${x} ${y} L${x} ${y + 9}`;
  return d;
}

/** A conductor from (x1,y) to (x2,y) sagging by `sag`. */
const span = (x1: number, x2: number, y: number, sag: number) => `M${x1} ${y} Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`;

const css = (v: Record<string, string>) => v as CSSProperties;

export function PowerLines({ variant = "hero", className = "" }: { variant?: "hero" | "footer"; className?: string }) {
  if (variant === "footer") {
    const wires = [
      { d: "M-20 30 Q720 150 1460 30", delay: "0.2s", pulse: "4s" },
      { d: "M-20 55 Q720 175 1460 55", delay: "0.35s" },
      { d: "M-20 80 Q720 196 1460 80", delay: "0.5s", pulse: "7.5s" },
    ];
    return (
      <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className={`h-full w-full ${className}`} aria-hidden="true" focusable="false">
        {wires.map((w) => (
          <g key={w.d}>
            <path d={w.d} pathLength={1} className="wire" style={css({ "--d": w.delay })} />
            {w.pulse ? <path d={w.d} pathLength={1} className="pulse" style={css({ "--d": w.pulse })} /> : null}
          </g>
        ))}
      </svg>
    );
  }

  const pylons = [200, 760, 1320];
  const ends = [
    { o: -60, y: 169 },
    { o: 60, y: 169 },
    { o: -44, y: 209 },
    { o: 44, y: 209 },
  ];
  const wires: { d: string; delay: number; pulse?: number }[] = [];
  const xs = [-200, ...pylons, 1640];
  for (let i = 0; i < xs.length - 1; i++) {
    ends.forEach((e, k) => {
      wires.push({
        d: span(xs[i] + e.o, xs[i + 1] + e.o, e.y, 46 + k * 4),
        delay: 0.5 + i * 0.25 + k * 0.06,
        pulse: (i === 1 && k === 0) || (i === 2 && k === 3) || (i === 0 && k === 2) ? 2.8 + i * 2.3 : undefined,
      });
    });
  }

  return (
    <svg viewBox={`0 0 1440 ${H}`} preserveAspectRatio="xMidYMax slice" className={`h-full w-full ${className}`} aria-hidden="true" focusable="false">
      {pylons.map((x, i) => (
        <path key={x} d={pylonPath(x)} className="pylon" style={css({ "--d": `${0.2 + i * 0.15}s` })} />
      ))}
      {wires.map((w) => (
        <g key={w.d}>
          <path d={w.d} pathLength={1} className="wire" style={css({ "--d": `${w.delay}s` })} />
          {w.pulse ? <path d={w.d} pathLength={1} className="pulse" style={css({ "--d": `${w.pulse}s` })} /> : null}
        </g>
      ))}
    </svg>
  );
}
