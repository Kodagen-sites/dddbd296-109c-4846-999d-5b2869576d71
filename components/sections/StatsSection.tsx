"use client";

import { siteConfig } from "@/content/site-config";
import { FadeUp, StaggerChildren } from "@/components/motion";

/**
 * ST1 — three-across stats band, bone background, hairline rules.
 * Uses formatted strings (e.g., "12B", "<2%") since not all values are
 * pure integers — a NumberCounter on prefixed strings looks worse than
 * a clean text drop with a fade-up.
 */
export default function StatsSection() {
  const stats = siteConfig.stats;
  return (
    <section className="section-pad bg-bg hairline-bottom">
      <div className="container-x">
        <FadeUp>
          <div className="eyebrow mb-12">By the numbers</div>
        </FadeUp>
        <StaggerChildren
          staggerDelay={0.1}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="md:border-l md:border-[var(--hairline)] md:first:border-l-0 md:pl-8"
            >
              <div className="font-display text-[clamp(48px,7vw,108px)] leading-none tracking-[-0.025em] text-ink font-light">
                {stat.value}
              </div>
              <div className="mt-4 max-w-[28ch] text-sm md:text-base text-muted leading-relaxed">
                {stat.label}
              </div>
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
