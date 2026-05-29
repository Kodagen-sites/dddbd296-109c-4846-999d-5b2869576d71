import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.company.name} collects, uses, and protects information.`,
};

const updated = "May 29, 2026";

export default function PrivacyPage() {
  return (
    <article className="pt-40 md:pt-48 pb-24 bg-bg">
      <div className="container-x max-w-3xl">
        <div className="eyebrow mb-6">Legal</div>
        <h1 className="font-display text-[clamp(36px,5vw,68px)] leading-[1.04] tracking-[-0.022em] text-ink mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted mb-12">Last updated · {updated}</p>

        <div className="prose-lex space-y-8 text-base md:text-lg text-ink leading-relaxed">
          <p>
            {siteConfig.company.legalName} (&ldquo;{siteConfig.company.name},&rdquo;
            &ldquo;we,&rdquo; &ldquo;our&rdquo;) provides legal-intelligence
            software to enterprise customers. This Privacy Policy explains what
            information we collect from visitors to {siteConfig.seo.siteUrl},
            how we use it, and the rights you have. It applies only to the
            marketing website — customer use of the product is governed by the
            data-processing addendum executed with that customer.
          </p>

          <Section title="1. Information we collect on this site">
            <p>
              <strong>Information you give us.</strong> If you submit our
              contact form or email us, we receive your name, work email,
              company, and the message you sent.
            </p>
            <p>
              <strong>Information collected automatically.</strong> Standard
              server logs (IP address, user agent, requested URL, timestamp)
              and basic first-party analytics about which pages get loaded. We
              do not run third-party trackers on this site.
            </p>
          </Section>

          <Section title="2. How we use it">
            <ul className="list-disc pl-6 space-y-2">
              <li>To respond to your inquiry.</li>
              <li>To improve the marketing website and content.</li>
              <li>To detect and prevent abuse of the contact form.</li>
              <li>To comply with our legal obligations.</li>
            </ul>
            <p>
              We do not sell personal information. We do not share marketing-
              site information with advertisers.
            </p>
          </Section>

          <Section title="3. Cookies">
            <p>
              We use a single first-party cookie to remember your cookie
              preferences. We do not set advertising cookies. Browser session
              storage may be used for in-page state.
            </p>
          </Section>

          <Section title="4. Retention">
            <p>
              Contact-form submissions are retained for 24 months for sales
              follow-up unless you ask us to delete them sooner. Server logs are
              retained for 30 days.
            </p>
          </Section>

          <Section title="5. Your rights">
            <p>
              Depending on where you live, you may have the right to access,
              correct, delete, or port the personal information we hold about
              you. To exercise these rights, email us at{" "}
              <a href={`mailto:${siteConfig.company.email}`} className="underline">
                {siteConfig.company.email}
              </a>{" "}
              and we will respond within 30 days.
            </p>
          </Section>

          <Section title="6. Security">
            <p>
              We maintain SOC 2 Type II and ISO 27001 certifications across the
              product. The marketing website inherits the same engineering
              discipline — HTTPS-only, hardened infrastructure, and minimal
              data collection.
            </p>
          </Section>

          <Section title="7. Contact">
            <p>
              Questions about this policy?{" "}
              <a href={`mailto:${siteConfig.company.email}`} className="underline">
                {siteConfig.company.email}
              </a>{" "}
              · {siteConfig.company.address}.
            </p>
          </Section>
        </div>
      </div>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-2xl md:text-3xl font-light tracking-[-0.012em] text-ink mb-4">
        {title}
      </h2>
      <div className="space-y-3 text-base md:text-lg text-ink/85">{children}</div>
    </section>
  );
}
