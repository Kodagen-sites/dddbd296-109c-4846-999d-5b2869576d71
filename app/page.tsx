import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import HeroScrubSection from "@/components/sections/HeroScrubSection";
import ValuePropSection from "@/components/sections/ValuePropSection";
import ServicesGridSection from "@/components/sections/ServicesGridSection";
import ManifestoSection from "@/components/sections/ManifestoSection";
import StatsSection from "@/components/sections/StatsSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import CtaSection from "@/components/sections/CtaSection";
import { FilmGrain } from "@/components/motion";

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
  alternates: { canonical: siteConfig.seo.siteUrl },
};

export default function HomePage() {
  return (
    <>
      <FilmGrain />
      <HeroScrubSection />
      <ValuePropSection />
      <ServicesGridSection />
      <ManifestoSection />
      <StatsSection />
      <WhyUsSection />
      <CtaSection />
    </>
  );
}
