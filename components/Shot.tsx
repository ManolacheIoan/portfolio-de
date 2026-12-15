import { asset } from "@/lib/asset";

/** A project screenshot (pre-optimized WebP in three sizes, 16:10). */
export function Shot({
  name,
  alt,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className = "",
}: {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const src = (w: number) => asset(`/projects/${name}-${w}.webp`);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-optimized by scripts/optimize-images.mjs
    <img
      src={src(1200)}
      srcSet={`${src(640)} 640w, ${src(960)} 960w, ${src(1200)} 1200w`}
      sizes={sizes}
      width={1200}
      height={750}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`block h-full w-full object-cover object-top ${className}`}
    />
  );
}
