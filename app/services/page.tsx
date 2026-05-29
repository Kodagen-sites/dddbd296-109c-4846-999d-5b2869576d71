import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import PageHero from "@/components/sections/PageHero";
import { FadeUp, StaggerChildren, CardTiltLayer } from "@/components/motion";
import CtaSection from "@/components/sections/CtaSection";
import { manifestImage } from "@/lib/image-fallback";

export const metadata: Metadata = {
  title: "Services — five workflows for modern counsel",
  description:
    "Contract review, litigation intelligence, compliance monitoring, document drafting, and regulatory research — engineered for enterprise legal teams.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={siteConfig.servicesEyebrow}
        title={
          <>
            Five workflows.
            <br />
            One operating system.
          </>
        }
        intro={siteConfig.servicesSub}
        image={siteConfig.servicesImage}
      />

      <section className="section-pad bg-bg hairline-bottom">
        <div className="container-x">
          <FadeUp>
            <div className="eyebrow mb-12">Capabilities</div>
          </FadeUp>
          <StaggerChildren
            staggerDelay={0.08}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {siteConfig.services.map((svc, i) => {
              const img = manifestImage(`service-${svc.slug}`);
              return (
                <CardTiltLayer key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="group block bg-[var(--bg-secondary)] border border-[var(--hairline)] hover:border-ink/40 transition-all h-full"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--hairline)]">
                      {img ? (
                        <img
                          src={img}
                          alt={svc.name}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          style={{ filter: "contrast(1.04) saturate(0.92)" }}
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg-primary)] to-[var(--bg-tertiary)]" />
                      )}
                      <div className="absolute top-4 left-4 eyebrow text-ink/80 bg-bg/70 px-2 py-1 backdrop-blur-sm">
                        {String(i + 1).padStart(2, "0")} / 0{siteConfig.services.length}
                      </div>
                    </div>
                    <div className="p-7 md:p-9">
                      <h3 className="font-display text-2xl md:text-3xl font-light tracking-[-0.012em] text-ink mb-3">
                        {svc.name}
                      </h3>
                      <p className="text-sm md:text-base text-muted leading-relaxed mb-6">
                        {svc.description}
                      </p>
                      <div className="hairline-top pt-4 flex items-center justify-between">
                        <span className="eyebrow">Read the playbook</span>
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

      <CtaSection />
    </>
  );
}
