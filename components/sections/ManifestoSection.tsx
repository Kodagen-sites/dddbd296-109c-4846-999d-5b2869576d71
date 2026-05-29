import { siteConfig } from "@/content/site-config";
import { FadeUp, TextReveal } from "@/components/motion";

/**
 * Oversized type manifesto — graphite inverse band for editorial rhythm.
 * Pulls the eye away from the bone palette and reinforces brand position.
 */
export default function ManifestoSection() {
  return (
    <section
      className="relative section-pad overflow-hidden"
      style={{
        background: "var(--bg-accent)",
        color: "var(--text-inverse)",
      }}
    >
      <div className="container-x">
        <FadeUp>
          <div
            className="eyebrow mb-6 inline-flex items-center gap-3"
            style={{ color: "rgba(240,240,238,0.6)" }}
          >
            <span
              className="inline-block h-px w-10"
              style={{ background: "rgba(240,240,238,0.4)" }}
            />
            {siteConfig.manifestoEyebrow}
          </div>
        </FadeUp>

        <TextReveal
          as="h2"
          className="font-display text-[clamp(36px,6.5vw,108px)] leading-[1.04] tracking-[-0.025em] font-light max-w-[22ch]"
          stagger={0.06}
        >
          {siteConfig.manifesto}
        </TextReveal>

        <FadeUp delay={0.3}>
          <div
            className="mt-14 hairline-top pt-6 grid grid-cols-1 md:grid-cols-4 gap-6 text-[11px] font-mono uppercase tracking-[0.18em]"
            style={{
              borderColor: "rgba(240,240,238,0.18)",
              color: "rgba(240,240,238,0.6)",
            }}
          >
            <span>Practising lawyers in the loop</span>
            <span>Primary-authority citations</span>
            <span>Per-tenant retrieval</span>
            <span>Built in New York</span>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
