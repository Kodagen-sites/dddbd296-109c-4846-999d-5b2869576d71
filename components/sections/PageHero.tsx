import type { ReactNode } from "react";

/**
 * PageHero — full-bleed band for inner pages.
 * Light mono-hairline theme: bone background, graphite ink overlay,
 * pale parchment scrim at the bottom for title legibility on the
 * cool-grey image, charcoal text. Fixed header floats over it.
 */
type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  image?: string;
};

export default function PageHero({ eyebrow, title, intro, image }: Props) {
  return (
    <section className="relative flex min-h-[58vh] items-end overflow-hidden bg-bg md:min-h-[64vh]">
      {image ? (
        <img
          src={image}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "contrast(1.02) saturate(0.92) brightness(1.02)" }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg-secondary)] via-[var(--bg-primary)] to-[var(--bg-tertiary)]" />
      )}
      {/* Bone scrim — bottom-heavy for headline legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[rgba(240,240,238,0.35)] to-transparent" />

      <div className="relative w-full px-5 pb-14 pt-44 md:px-10 md:pb-20 md:pt-48">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
            <span className="mr-3 inline-block h-px w-10 align-middle bg-[var(--hairline-strong)]" />
            {eyebrow}
          </div>
          <h1 className="max-w-[20ch] font-display text-[clamp(40px,7vw,96px)] font-light leading-[1.0] tracking-[-0.02em] text-ink">
            {title}
          </h1>
          {intro ? (
            <p className="mt-8 max-w-[640px] text-lg leading-relaxed text-muted">
              {intro}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
