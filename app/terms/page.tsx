import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms governing your use of the ${siteConfig.company.name} marketing website.`,
};

const updated = "May 29, 2026";

export default function TermsPage() {
  return (
    <article className="pt-40 md:pt-48 pb-24 bg-bg">
      <div className="container-x max-w-3xl">
        <div className="eyebrow mb-6">Legal</div>
        <h1 className="font-display text-[clamp(36px,5vw,68px)] leading-[1.04] tracking-[-0.022em] text-ink mb-4">
          Terms of Use
        </h1>
        <p className="text-sm text-muted mb-12">Last updated · {updated}</p>

        <div className="space-y-8 text-base md:text-lg text-ink leading-relaxed">
          <p>
            These Terms of Use govern your access to the marketing website
            operated by {siteConfig.company.legalName} (&ldquo;Lexora,&rdquo;
            &ldquo;we,&rdquo; or &ldquo;our&rdquo;) at {siteConfig.seo.siteUrl}.
            Use of the Lexora AI product itself is governed by a separately
            executed Master Services Agreement.
          </p>

          <Section title="1. Acceptable use">
            <p>
              You agree to use this site lawfully and not to attempt to disrupt
              or compromise it. No scraping at volume, no scraping behind any
              technical access controls, no reverse engineering of any
              interactive content on this site.
            </p>
          </Section>

          <Section title="2. Intellectual property">
            <p>
              All copy, design, code, and imagery on this site is © Lexora AI,
              Inc. or licensed to us. You may quote short excerpts with
              attribution. You may not redistribute the site or its content.
            </p>
          </Section>

          <Section title="3. No legal advice">
            <p>
              Nothing on this marketing website constitutes legal advice. The
              product is software used by legal professionals — it does not
              create an attorney-client relationship between you and Lexora.
            </p>
          </Section>

          <Section title="4. Disclaimer of warranties">
            <p>
              The site is provided &quot;as is&quot; with no warranties,
              express or implied. We do not warrant that the site will be
              uninterrupted or error-free.
            </p>
          </Section>

          <Section title="5. Limitation of liability">
            <p>
              To the maximum extent permitted by law, Lexora shall not be
              liable for any indirect, incidental, special, consequential, or
              punitive damages arising from your use of this marketing site.
            </p>
          </Section>

          <Section title="6. Governing law">
            <p>
              These Terms are governed by the laws of the State of New York,
              without regard to conflict-of-laws principles. Any dispute will
              be heard in the state or federal courts located in New York
              County, New York.
            </p>
          </Section>

          <Section title="7. Updates">
            <p>
              We may update these Terms from time to time. Material changes
              will be posted with a new &ldquo;Last updated&rdquo; date.
            </p>
          </Section>

          <Section title="8. Contact">
            <p>
              Questions?{" "}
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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl md:text-3xl font-light tracking-[-0.012em] text-ink mb-4">
        {title}
      </h2>
      <div className="space-y-3 text-base md:text-lg text-ink/85">{children}</div>
    </section>
  );
}
