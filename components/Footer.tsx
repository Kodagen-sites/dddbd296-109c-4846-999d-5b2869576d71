"use client";

import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { SocialLinks } from "./social-icons";
import { FadeUp } from "./motion";

/**
 * FT2 Asymmetric Editorial
 * Left: brand statement (oversized). Right: 2 columns (nav + contact).
 * Bottom: legal row + © + socials.
 * Light mono-hairline theme.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-bg text-ink hairline-top">
      <div className="container-x py-16 md:py-24">
        <div className="grid md:grid-cols-12 gap-12 md:gap-10">
          {/* Left — brand statement */}
          <div className="md:col-span-7">
            <FadeUp>
              <div className="eyebrow mb-5">{siteConfig.company.location}</div>
            </FadeUp>
            <FadeUp delay={0.05}>
              <p className="font-display text-3xl md:text-5xl leading-[1.05] tracking-tight text-ink max-w-2xl">
                {siteConfig.company.tagline}{" "}
                <span className="text-muted">
                  Built in New York for general counsel that ships.
                </span>
              </p>
            </FadeUp>
            <FadeUp delay={0.12}>
              <div className="mt-10 hairline-top pt-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
                {siteConfig.trustBar.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right — nav + contact */}
          <div className="md:col-span-5 grid grid-cols-2 gap-8 md:pl-8 md:border-l md:border-[var(--hairline)]">
            <div>
              <div className="eyebrow mb-4">Navigate</div>
              <ul className="space-y-2.5 font-display text-base">
                <li><Link href="/" className="hover:opacity-60 transition-opacity">Home</Link></li>
                <li><Link href="/services" className="hover:opacity-60 transition-opacity">Services</Link></li>
                <li><Link href="/about" className="hover:opacity-60 transition-opacity">About</Link></li>
                <li><Link href="/contact" className="hover:opacity-60 transition-opacity">Contact</Link></li>
              </ul>
            </div>
            <div>
              <div className="eyebrow mb-4">Contact</div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href={`mailto:${siteConfig.company.email}`} className="hover:opacity-60 transition-opacity">
                    {siteConfig.company.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${siteConfig.company.phone.replace(/\s/g, "")}`} className="hover:opacity-60 transition-opacity">
                    {siteConfig.company.phone}
                  </a>
                </li>
                <li className="text-muted text-[13px] leading-relaxed pt-1">
                  {siteConfig.company.address}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 hairline-top flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="flex items-center gap-5 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
            <span>© {year} {siteConfig.company.legalName}. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <ul className="flex gap-5 text-[11px] font-mono uppercase tracking-[0.18em] text-muted">
              {siteConfig.legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-ink transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <SocialLinks
              socials={siteConfig.socials as Record<string, string>}
              className="flex gap-3 text-muted"
              iconClassName="h-4 w-4"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
