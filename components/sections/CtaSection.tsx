import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { FadeUp, MagneticButton } from "@/components/motion";

/**
 * CTA1 — centered oversized type on bone, with optional hero-image
 * parallax background. Final conversion moment.
 */
export default function CtaSection() {
  const hasImage = !!siteConfig.ctaImage;
  return (
    <section className="relative section-pad overflow-hidden bg-bg">
      {hasImage ? (
        <>
          <img
            src={siteConfig.ctaImage}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: "contrast(1.04) saturate(0.9) brightness(1.03)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(240,240,238,0.55)] via-[rgba(240,240,238,0.85)] to-[rgba(240,240,238,1)]" />
        </>
      ) : null}

      <div className="container-x relative">
        <div className="max-w-3xl mx-auto text-center">
          <FadeUp>
            <div className="eyebrow mb-6">{siteConfig.cta.eyebrow}</div>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h2 className="font-display text-[clamp(40px,7vw,108px)] leading-[1.0] tracking-[-0.025em] text-ink font-light mb-8">
              {siteConfig.cta.heading}
            </h2>
          </FadeUp>
          <FadeUp delay={0.12}>
            <p className="text-base md:text-lg text-muted max-w-xl mx-auto leading-relaxed mb-12">
              {siteConfig.cta.body}
            </p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <MagneticButton
                as="a"
                href={siteConfig.cta.primary.href}
                className="min-h-[52px] px-8 py-4 rounded-full bg-ink text-[var(--text-inverse)] font-display font-medium text-sm tracking-[0.08em] uppercase hover:brightness-110 transition-all inline-flex items-center justify-center"
              >
                {siteConfig.cta.primary.label}
                <span className="ml-2">→</span>
              </MagneticButton>
              <Link
                href={siteConfig.cta.secondary.href}
                className="min-h-[52px] px-8 py-4 rounded-full border border-[var(--hairline-strong)] text-ink font-display font-medium text-sm tracking-[0.08em] uppercase hover:bg-[var(--bg-secondary)] inline-flex items-center justify-center"
              >
                {siteConfig.cta.secondary.label}
              </Link>
            </div>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div className="mt-12 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
              {siteConfig.cta.trustBar.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
