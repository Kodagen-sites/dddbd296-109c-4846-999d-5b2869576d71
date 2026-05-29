"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import ScrollCanvas from "@/components/ScrollCanvas";
import { siteConfig } from "@/content/site-config";
import { MagneticButton } from "@/components/motion";

/**
 * HERO SCRUB SECTION — Archetype G Mode 3 (scrub-cinematic)
 * - HO2 left-split layout: text-left, video-right.
 * - H6 weight-cascade text entrance (E2 word-split rise).
 * - Frames painted by ScrollCanvas; pinned for ~6 viewports of scroll.
 * - LIGHT theme: bone background, graphite ink text, hairline rules.
 */
export default function HeroScrubSection() {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);

  const frameCount = siteConfig.scrollHero.frameCount;
  const hasFrames = frameCount > 0;
  const frameTemplate = siteConfig.scrollHero.frameUrlTemplate;
  const posterSrc =
    siteConfig.scrollHero.posterUrl || siteConfig.scrollHero.imageUrl || "";

  // Container variant — triggers stagger across the headline + body + ctas
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.25 },
    },
  };
  const item = reduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { y: 30, opacity: 0 },
        visible: {
          y: 0,
          opacity: 1,
          transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
        },
      };

  // Headline opacity fades a touch as the user scrolls into the second
  // half of the pin — keeps the cinematic frames legible at the end of
  // the scrub. (Not for ScrollCanvas overlay text — this is wrapped
  // overlay text that fades subtly.)
  const headlineOpacity = 1 - Math.max(0, Math.min(1, (progress - 0.45) / 0.45));

  return (
    <section className="relative bg-bg hairline-bottom">
      {hasFrames ? (
        <ScrollCanvas
          frameCount={frameCount}
          pattern={frameTemplate}
          padLength={4}
          scrollDistance={siteConfig.scrollHero.scrollDistance}
          loadingLabel={siteConfig.company.name}
          loadingVariant="L1"
          onProgress={setProgress}
        >
          <HeroOverlay
            opacity={headlineOpacity}
            container={container}
            item={item}
          />
        </ScrollCanvas>
      ) : (
        // Fallback while frames are not yet uploaded — render the poster
        // image as a still hero with the same overlay. The cinematic feel
        // is reduced but the page still ships and reads correctly.
        <div className="relative min-h-[100vh] overflow-hidden">
          {posterSrc ? (
            <img
              src={posterSrc}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg-secondary)] via-[var(--bg-primary)] to-[var(--bg-tertiary)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(240,240,238,0.9)] via-[rgba(240,240,238,0.5)] to-transparent" />
          <div className="relative min-h-[100vh] flex items-end pb-16 md:pb-24">
            <HeroOverlay
              opacity={1}
              container={container}
              item={item}
            />
          </div>
        </div>
      )}
    </section>
  );
}

function HeroOverlay({
  opacity,
  container,
  item,
}: {
  opacity: number;
  container: any;
  item: any;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={container}
      className="container-x relative h-full grid grid-cols-1 md:grid-cols-12 items-end pb-12 md:pb-20 pt-44 md:pt-48"
      style={{ opacity }}
    >
      <div className="md:col-span-7 lg:col-span-6">
        <motion.div variants={item} className="eyebrow mb-6 inline-flex items-center gap-3">
          <span className="inline-block h-px w-10 bg-[var(--hairline-strong)]" />
          {siteConfig.hero.eyebrow}
        </motion.div>

        <h1 className="font-display text-[clamp(48px,8vw,124px)] leading-[0.96] tracking-[-0.025em] text-ink mb-8">
          {siteConfig.hero.h1.map((line, i) => {
            const weightClass =
              line.weight === "bold"
                ? "font-semibold"
                : line.weight === "thin"
                  ? "font-extralight text-muted"
                  : "font-light";
            return (
              <span
                key={i}
                aria-hidden
                className="block overflow-hidden"
              >
                <motion.span
                  variants={item}
                  className={`block ${weightClass}`}
                >
                  {line.text}
                </motion.span>
              </span>
            );
          })}
        </h1>

        <motion.p
          variants={item}
          className="max-w-xl text-base md:text-lg leading-relaxed text-muted mb-10"
        >
          {siteConfig.hero.body}
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-3"
        >
          <MagneticButton
            as="a"
            href={siteConfig.hero.primaryCta.href}
            className="min-h-[48px] px-7 py-3.5 rounded-full bg-ink text-[var(--text-inverse)] font-display font-medium text-sm tracking-[0.08em] uppercase hover:brightness-110 transition-all inline-flex items-center justify-center"
          >
            {siteConfig.hero.primaryCta.label}
            <span className="ml-2">→</span>
          </MagneticButton>
          <Link
            href={siteConfig.hero.secondaryCta.href}
            className="min-h-[48px] px-7 py-3.5 rounded-full border border-[var(--hairline-strong)] bg-white/40 backdrop-blur-md text-ink font-display font-medium text-sm tracking-[0.08em] uppercase hover:bg-white/60 transition-all inline-flex items-center justify-center"
          >
            {siteConfig.hero.secondaryCta.label}
          </Link>
        </motion.div>
      </div>

      <motion.div
        variants={item}
        className="hidden md:flex md:col-start-11 md:col-span-2 flex-col items-end justify-end gap-3 text-right"
      >
        <span className="eyebrow">{siteConfig.company.location}</span>
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted">
          Scroll to scrub ↓
        </span>
      </motion.div>
    </motion.div>
  );
}
