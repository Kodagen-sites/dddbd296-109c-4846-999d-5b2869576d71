import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import PageHero from "@/components/sections/PageHero";
import { FadeUp, StaggerChildren, TextReveal } from "@/components/motion";
import StatsSection from "@/components/sections/StatsSection";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "About — built in New York for general counsel",
  description: siteConfig.aboutLead,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={siteConfig.aboutEyebrow}
        title={
          <>
            An AI atelier
            <br />
            for general counsel.
          </>
        }
        intro={siteConfig.aboutLead}
        image={siteConfig.aboutImage}
      />

      {/* AB2 — industry hero with bold-contrast headline */}
      <section className="section-pad bg-bg hairline-bottom">
        <div className="container-x grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <FadeUp>
              <div className="eyebrow mb-5">Our position</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <TextReveal
                as="h2"
                className="font-display text-[clamp(32px,4.6vw,60px)] leading-[1.04] tracking-[-0.022em] text-ink"
              >
                The bar deserves software designed for the bar.
              </TextReveal>
            </FadeUp>
          </div>
          <div className="md:col-span-7 md:pt-2">
            <FadeUp delay={0.16}>
              <p className="text-lg md:text-xl text-muted leading-relaxed max-w-[58ch] mb-6">
                {siteConfig.aboutBody}
              </p>
            </FadeUp>
            <FadeUp delay={0.24}>
              <div className="mt-8 hairline-top pt-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                {siteConfig.trustBar.map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Values grid */}
      <section
        className="section-pad hairline-bottom"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="container-x">
          <FadeUp>
            <div className="eyebrow mb-12">Values</div>
          </FadeUp>
          <StaggerChildren
            staggerDelay={0.08}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12"
          >
            {siteConfig.values.map((value, i) => (
              <div
                key={value.title}
                className="hairline-top pt-8 grid grid-cols-12 gap-4"
              >
                <div className="col-span-2 eyebrow">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="col-span-10">
                  <h3 className="font-display text-2xl md:text-3xl font-light tracking-[-0.012em] text-ink mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted leading-relaxed">
                    {value.body}
                  </p>
                </div>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      <StatsSection />
      <CtaSection />
    </>
  );
}
