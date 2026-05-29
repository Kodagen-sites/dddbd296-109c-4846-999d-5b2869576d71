import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import PageHero from "@/components/sections/PageHero";
import { FadeUp, StaggerChildren, MagneticButton } from "@/components/motion";
import CtaSection from "@/components/sections/CtaSection";
import { manifestImage } from "@/lib/image-fallback";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<Params> },
): Promise<Metadata> {
  const { slug } = await params;
  const svc = siteConfig.services.find((s) => s.slug === slug);
  if (!svc) return { title: "Service" };
  return {
    title: `${svc.name} — Lexora AI`,
    description: svc.short,
  };
}

export default async function ServiceDetailPage(
  { params }: { params: Promise<Params> },
) {
  const { slug } = await params;
  const svc = siteConfig.services.find((s) => s.slug === slug);
  if (!svc) notFound();

  const others = siteConfig.services.filter((s) => s.slug !== slug);
  const img = manifestImage(`service-${svc.slug}`);

  return (
    <>
      <PageHero
        eyebrow="Capability"
        title={svc.name}
        intro={svc.short}
        image={img || siteConfig.servicesImage}
      />

      <section className="section-pad bg-bg hairline-bottom">
        <div className="container-x grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-7">
            <FadeUp>
              <div className="eyebrow mb-6">Overview</div>
            </FadeUp>
            <FadeUp delay={0.08}>
              <p className="text-lg md:text-xl text-ink leading-relaxed max-w-[58ch] mb-10">
                {svc.description}
              </p>
            </FadeUp>

            <FadeUp delay={0.16}>
              <div className="eyebrow hairline-top pt-6 mb-5">What you get</div>
            </FadeUp>
            <StaggerChildren staggerDelay={0.06} className="space-y-4">
              {svc.highlights.map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-4 hairline-bottom pb-4"
                >
                  <span className="font-mono text-xs text-muted pt-1">→</span>
                  <span className="text-base md:text-lg text-ink leading-relaxed">
                    {line}
                  </span>
                </div>
              ))}
            </StaggerChildren>

            <FadeUp delay={0.3}>
              <div className="mt-12 flex flex-col sm:flex-row gap-3">
                <MagneticButton
                  as="a"
                  href={siteConfig.hero.primaryCta.href}
                  className="min-h-[48px] px-7 py-3.5 rounded-full bg-ink text-[var(--text-inverse)] font-display font-medium text-sm tracking-[0.08em] uppercase inline-flex items-center justify-center"
                >
                  {siteConfig.hero.primaryCta.label}
                  <span className="ml-2">→</span>
                </MagneticButton>
                <Link
                  href="/services"
                  className="min-h-[48px] px-7 py-3.5 rounded-full border border-[var(--hairline-strong)] text-ink font-display font-medium text-sm tracking-[0.08em] uppercase hover:bg-[var(--bg-secondary)] inline-flex items-center justify-center"
                >
                  ← All services
                </Link>
              </div>
            </FadeUp>
          </div>

          <aside className="md:col-span-5 md:pt-0">
            <div className="md:sticky md:top-32">
              <div className="border border-[var(--hairline)] bg-[var(--bg-secondary)] p-8">
                <div className="eyebrow mb-5">Other capabilities</div>
                <ul className="divide-y divide-[var(--hairline)]">
                  {others.map((o) => (
                    <li key={o.slug} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        href={`/services/${o.slug}`}
                        className="group flex items-center justify-between text-ink hover:opacity-70 transition-opacity"
                      >
                        <span className="font-display text-base md:text-lg">
                          {o.name}
                        </span>
                        <span className="text-lg transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
