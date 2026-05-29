import Image from "next/image";
import { siteConfig } from "@/content/site-config";
import { FadeUp, TextReveal } from "@/components/motion";

/**
 * VV4-style — two-column value prop. Left: oversized H2 + body. Right:
 * editorial image (services hero shot). Mono-hairline.
 */
export default function ValuePropSection() {
  return (
    <section className="section-pad bg-bg hairline-bottom">
      <div className="container-x grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        <div className="md:col-span-7">
          <FadeUp>
            <div className="eyebrow mb-5">A new operating layer for legal</div>
          </FadeUp>

          <TextReveal
            as="h2"
            className="font-display text-[clamp(36px,5.4vw,76px)] leading-[1.04] tracking-[-0.022em] text-ink mb-8 max-w-[18ch]"
          >
            We rebuilt the workspace, then quietly shipped the model.
          </TextReveal>

          <FadeUp delay={0.1}>
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-[58ch]">
              Lexora reads contracts, watches the regulator, and surfaces the
              litigation patterns your team needs to see — in the same Word,
              Slack, and document-management surfaces you already trust.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="mt-10 hairline-top pt-6 grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
              <span>Microsoft 365 native</span>
              <span>NetDocuments / iManage</span>
              <span>Slack &amp; Teams alerts</span>
              <span>SOC 2 Type II</span>
              <span>Per-tenant retrieval</span>
              <span>Built in New York</span>
            </div>
          </FadeUp>
        </div>

        <div className="md:col-span-5">
          <FadeUp delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden border border-[var(--hairline)]">
              {siteConfig.servicesImage ? (
                <img
                  src={siteConfig.servicesImage}
                  alt="A folded sheet of bone-white paper resting on a polished graphite countertop, lit by cool overcast daylight."
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ filter: "contrast(1.04) saturate(0.92)" }}
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-tertiary)]" />
              )}
            </div>
            <div className="mt-4 eyebrow flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-[var(--hairline-strong)]" />
              Plate I · The workspace
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
