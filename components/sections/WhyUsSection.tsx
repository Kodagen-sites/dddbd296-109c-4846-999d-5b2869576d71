import { siteConfig } from "@/content/site-config";
import { FadeUp, StaggerChildren, CardTiltLayer } from "@/components/motion";

/**
 * VV3 — pillars / why-us, 3-across cards on bone-secondary tier.
 */
export default function WhyUsSection() {
  return (
    <section
      className="section-pad hairline-bottom"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="container-x">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-7">
            <FadeUp>
              <div className="eyebrow mb-5">{siteConfig.whyUsEyebrow}</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="font-display text-[clamp(34px,5vw,68px)] leading-[1.04] tracking-[-0.022em] text-ink max-w-[18ch]">
                {siteConfig.whyUsHeading}
              </h2>
            </FadeUp>
          </div>
        </div>

        <StaggerChildren
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {siteConfig.whyUs.map((item, i) => (
            <CardTiltLayer key={item.title}>
              <div className="h-full bg-bg border border-[var(--hairline)] p-8 md:p-10">
                <div className="eyebrow mb-6">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-display text-2xl md:text-3xl font-light tracking-[-0.012em] text-ink mb-4">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-muted leading-relaxed">
                  {item.body}
                </p>
              </div>
            </CardTiltLayer>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
