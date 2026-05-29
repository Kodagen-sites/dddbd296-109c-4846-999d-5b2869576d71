import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { FadeUp, StaggerChildren, CardTiltLayer } from "@/components/motion";
import { manifestImage } from "@/lib/image-fallback";

/**
 * CV7 Bento — 5 service cards in an asymmetric grid.
 * Each card: index marker + name + short + arrow. Hover lifts gently
 * via CardTiltLayer. First card spans 2 cols on desktop for visual
 * weight (editorial bento rhythm).
 */
export default function ServicesGridSection() {
  const services = siteConfig.services;

  return (
    <section
      className="section-pad hairline-bottom"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="container-x">
        <div className="grid md:grid-cols-12 gap-10 mb-14 md:mb-20">
          <div className="md:col-span-7">
            <FadeUp>
              <div className="eyebrow mb-5">{siteConfig.servicesEyebrow}</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="font-display text-[clamp(34px,5vw,68px)] leading-[1.04] tracking-[-0.022em] text-ink max-w-[18ch]">
                {siteConfig.servicesHeading}
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.16} className="md:col-span-5 md:pt-3">
            <p className="text-base md:text-lg text-muted leading-relaxed max-w-[44ch]">
              {siteConfig.servicesSub}
            </p>
          </FadeUp>
        </div>

        <StaggerChildren
          staggerDelay={0.07}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
        >
          {services.map((svc, i) => {
            const spanClass =
              i === 0
                ? "lg:col-span-4"
                : i === 1
                  ? "lg:col-span-2"
                  : i === 2
                    ? "lg:col-span-2"
                    : i === 3
                      ? "lg:col-span-2"
                      : "lg:col-span-2";
            const img = manifestImage(`service-${svc.slug}`);
            return (
              <CardTiltLayer key={svc.slug} className={`${spanClass}`}>
                <Link
                  href={`/services/${svc.slug}`}
                  className="group block bg-bg border border-[var(--hairline)] hover:border-ink/40 transition-all h-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--hairline)]">
                    {img ? (
                      <img
                        src={img}
                        alt={svc.name}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        style={{ filter: "contrast(1.04) saturate(0.92)" }}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-tertiary)]" />
                    )}
                    <div className="absolute top-4 left-4 eyebrow text-ink/80 bg-bg/70 px-2 py-1 backdrop-blur-sm">
                      {String(i + 1).padStart(2, "0")} / 05
                    </div>
                  </div>
                  <div className="p-6 md:p-8">
                    <h3 className="font-display text-2xl md:text-3xl font-light tracking-[-0.01em] text-ink mb-3">
                      {svc.name}
                    </h3>
                    <p className="text-sm md:text-base text-muted leading-snug mb-6 line-clamp-3">
                      {svc.short}
                    </p>
                    <div className="hairline-top pt-4 flex items-center justify-between">
                      <span className="eyebrow">Read playbook</span>
                      <span className="text-ink text-lg transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </CardTiltLayer>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
