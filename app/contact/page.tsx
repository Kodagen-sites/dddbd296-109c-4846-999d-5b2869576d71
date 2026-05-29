import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import { FadeUp } from "@/components/motion";

export const metadata: Metadata = {
  title: "Contact — talk to sales",
  description:
    "Tell us about your team's matter mix and the workflows you're trying to upgrade. We'll come back within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={siteConfig.contact.eyebrow}
        title={
          <>
            Talk to the
            <br />
            team.
          </>
        }
        intro={siteConfig.contact.body}
        image={siteConfig.contact.image}
      />

      <section className="section-pad bg-bg hairline-bottom">
        <div className="container-x grid md:grid-cols-12 gap-10 md:gap-16">
          {/* CT4 split — left photo column / right form */}
          <div className="md:col-span-5">
            <FadeUp>
              <div className="relative aspect-[4/5] overflow-hidden border border-[var(--hairline)] mb-8">
                {siteConfig.contact.image ? (
                  <img
                    src={siteConfig.contact.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ filter: "contrast(1.04) saturate(0.92)" }}
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-tertiary)]" />
                )}
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div className="space-y-6">
                <div>
                  <div className="eyebrow mb-2">Sales</div>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-display text-xl md:text-2xl text-ink hover:opacity-70 transition-opacity"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
                <div>
                  <div className="eyebrow mb-2">Phone</div>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                    className="font-display text-xl md:text-2xl text-ink hover:opacity-70 transition-opacity"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </div>
                <div>
                  <div className="eyebrow mb-2">Office</div>
                  <p className="text-base md:text-lg text-ink leading-relaxed max-w-[36ch]">
                    {siteConfig.contact.address}
                  </p>
                </div>
                <div>
                  <div className="eyebrow mb-2">Hours</div>
                  <p className="text-base text-muted">
                    {siteConfig.contact.hours}
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          <div className="md:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
