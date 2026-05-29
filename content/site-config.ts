// ============================================================
// site-config.ts — single source of truth for Lexora AI
//
// Generation manifest (Phase Gate verifies completeness):
//   archetype: G              g_render_mode: scrub-cinematic
//   style: S1-mono-override   color_variant: mono-hairline (locked)
//   voice_family: V6 (Systems/technical — B2B AI tone)
//   card_variant: CV7 (bento)         cta_variant: CTA1 (centered oversized)
//   header_variant: pill-floating     footer_variant: FT2 (asymmetric editorial)
//   hero_overlay: HO2 (left-split)    hero_text: H6 (weight-cascade)
//   hero_entrance: E2 (word-split rise)   loading_variant: L1 (hairline)
//   scene_variant: V1 atelier         motion_variant: M2 (gentle push)
//   hero_treatment: scrubbed-frames   glass_material: frosted-hairline
//   motion_vocabulary: ease-cinematic
//   composition_pattern: frame-within-frame (right two-thirds subject)
//   lighting_temperature: gallery-museum-cool-daylight
//   narrative_shape: editorial-slow-reveal
//   industry: ai_legal_tech (B2B SaaS — no booking, no cart)
//   build_mode: landing (no admin, public-site only)
//   auth_strategy: none               subscribers_enabled: false
//   asset_mode: live-generate         framesScenes: 1 (192 @ 24fps)
// ============================================================

import manifest from "./asset-manifest.json";
import frames from "./frames-manifest.json";

const img = (slot: string, fallback = "") =>
  (manifest as { images?: Record<string, string> }).images?.[slot] ?? fallback;
const vid = (slot: string, fallback = "") =>
  (manifest as { videos?: Record<string, string> }).videos?.[slot] ?? fallback;

export const siteConfig = {
  company: {
    name: "Lexora AI",
    legalName: "Lexora AI, Inc.",
    tagline: "Legal intelligence, engineered.",
    description:
      "Lexora AI is the operating layer for modern legal teams — contract review, litigation intelligence, and compliance monitoring built for enterprise scale.",
    email: "sales@lexora.ai",
    phone: "+1 (212) 555-0140",
    address: "200 Park Avenue, New York, NY 10166",
    city: "New York",
    region: "NY",
    country: "US",
    location: "New York, NY",
  },

  brand: {
    bg: "#F0F0EE",
    surface: "#E8E8E5",
    ink: "#0A0A0A",
    accent: "#2A2A2A",
  },

  typography: {
    display: "Outfit",
    body: "Figtree",
  },

  // -------- SEO --------
  seo: {
    siteUrl: "https://lexora.ai",
    locale: "en_US",
    htmlLang: "en",
    defaultTitle: "Lexora AI — Legal intelligence, engineered.",
    defaultDescription:
      "Enterprise-grade AI for contract review, litigation intelligence, compliance monitoring, document drafting, and regulatory research. Built for general counsel and AmLaw teams.",
    ogImage: img("og-image", "/og-default.png"),
    twitterHandle: "",
    noindexPaths: ["/api"],
  },

  socials: {
    linkedin: "https://www.linkedin.com/company/lexora-ai",
    twitter: "https://twitter.com/lexora_ai",
    instagram: "",
    facebook: "",
    youtube: "",
    tiktok: "",
    threads: "",
    pinterest: "",
    whatsapp: "",
  },

  // -------- Hero (HO2 + H6 weight cascade) --------
  hero: {
    eyebrow: "AI for legal teams · New York",
    h1: [
      { text: "Legal intelligence,", weight: "light" as const },
      { text: "engineered.", weight: "bold" as const },
      { text: "For counsel that ships.", weight: "thin" as const },
    ],
    body:
      "Lexora is the operating layer for modern legal departments. Contract review, litigation intelligence, and compliance monitoring — engineered for enterprise scale and reviewed by the bar.",
    primaryCta: { label: "Contact sales", href: "/contact" },
    secondaryCta: { label: "Read the playbook", href: "/services" },
  },

  // -------- Header / Footer variants --------
  headerVariant: "pill-floating" as const,
  footerVariant: "FT2" as const,

  // -------- Mixed-media for archetype G scrub --------
  scrollHero: {
    archetype: "G" as const,
    styleId: "mono-hairline",
    assetMode: "live-generate" as const,
    gRenderMode: "scrub-cinematic" as const,
    imageUrl: img("scene-1-end", ""),
    posterUrl: img("scene-1-start", ""),
    videoUrl: vid("scene-1", ""),
    frameCount: (frames as { frameCount?: number }).frameCount ?? 0,
    frameUrlTemplate:
      (frames as { frameUrlTemplate?: string }).frameUrlTemplate ??
      "/frames/frame-{NNNN}.jpg",
    scrollDistance: 6,
  },

  // -------- Services (5 — drives Services grid + per-page /services/[slug]) --------
  servicesEyebrow: "Capabilities",
  servicesHeading: "Five workflows. One operating system for counsel.",
  servicesSub:
    "Lexora reorganises the work your team already does — review, monitor, draft, research — into one auditable workspace.",
  services: [
    {
      slug: "contract-review",
      name: "AI contract review",
      short: "Mark up, redline, and benchmark agreements in minutes.",
      description:
        "Lexora reads your paper and your counterparties' the same way a senior associate would — clause by clause, against your playbook, in your house style. Output is a redlined Word doc and a structured issues list.",
      highlights: [
        "House playbook trained on your prior negotiations",
        "Side-by-side redline + audit trail",
        "Word + Google Docs round-trip with full clause provenance",
      ],
    },
    {
      slug: "litigation-intelligence",
      name: "Litigation intelligence",
      short: "Surface motion outcomes, judge tendencies, and counterparty patterns.",
      description:
        "Litigation intelligence indexes federal and state dockets in real time and surfaces what matters: how a particular judge has ruled, which arguments survived motion practice, how opposing counsel actually litigates.",
      highlights: [
        "Federal + state docket coverage updated nightly",
        "Judge-level outcome models with citation provenance",
        "Counterparty playbook auto-built from prior matters",
      ],
    },
    {
      slug: "compliance-monitoring",
      name: "Compliance monitoring",
      short: "Continuous regulatory scanning across the 50 states and federal.",
      description:
        "Compliance monitoring watches the regulatory perimeter you care about — by jurisdiction, by topic, by counterparty — and pushes plain-English alerts the day rules change, with citations general counsel can forward upstream.",
      highlights: [
        "Per-tenant policy fingerprint, no shared scoring",
        "Plain-English change notes with original citations",
        "Slack, Teams, and email delivery — your audit log",
      ],
    },
    {
      slug: "document-drafting",
      name: "Document drafting",
      short: "Draft NDAs, MSAs, and SOWs from a single brief.",
      description:
        "Document drafting starts from your forms — not the public web. Lexora composes first drafts using your house language, your fallback positions, and your bench of approved clauses, then hands the file to your associate already 80% complete.",
      highlights: [
        "Forms library scoped per matter and per business unit",
        "Approved-clause bench with one-click insert",
        "Outputs in Word with tracked-change provenance",
      ],
    },
    {
      slug: "regulatory-research",
      name: "Regulatory research",
      short: "Research memos with citations general counsel can sign off on.",
      description:
        "Regulatory research answers the questions your team actually asks — and produces a memo with citations to primary authority, not aggregated headlines. Use it as a first pass or as the final word; the audit trail is always intact.",
      highlights: [
        "Primary-authority citations, no model hallucinations",
        "Memo output in your house template",
        "Reviewer mode for senior counsel sign-off",
      ],
    },
  ],

  // -------- About --------
  aboutEyebrow: "About",
  aboutHeading: "An AI atelier for general counsel.",
  aboutLead:
    "We started Lexora because the tools your team already pays for don't actually do the work. Generic AI hallucinates citations. Legacy litigation tools surface ten thousand results when you wanted three. Compliance vendors notify you of changes that don't apply.",
  aboutBody:
    "Lexora is built in New York by a team of practising lawyers and machine-learning engineers. Every model that goes near a client matter is grounded in primary authority, evaluated against partners' own work, and gated behind an audit trail your CISO can read. We sell to law firms, in-house teams, and the regulated enterprises that depend on them.",
  values: [
    {
      title: "Primary authority or nothing",
      body:
        "Every model output cites the rule, the case, or the contract clause it relied on — never an aggregated summary, never a hallucination.",
    },
    {
      title: "Per-tenant by construction",
      body:
        "No shared playbook, no shared embeddings, no shared retrieval. Your house language is yours.",
    },
    {
      title: "Audited end-to-end",
      body:
        "Every prompt, every output, every reviewer action is logged. Your audit trail survives every model upgrade and every personnel change.",
    },
    {
      title: "Built with the bar",
      body:
        "Our advisory bench is general counsel, former DOJ, and AmLaw 100 litigators. The product gets reviewed against their work, every release.",
    },
  ],

  // -------- Stats (ST1 three-across) --------
  stats: [
    { value: "12B", label: "Tokens of primary authority indexed" },
    { value: "9", label: "AmLaw 100 firms in early access" },
    { value: "<2%", label: "Citation error rate, evaluated quarterly" },
  ],

  // -------- Process / why us --------
  whyUsEyebrow: "Why Lexora",
  whyUsHeading: "Engineering discipline meets the law.",
  whyUs: [
    {
      title: "Built for review.",
      body:
        "Every output is reviewable. Every citation is checkable. Every model decision is auditable. The lawyer is always in the loop — that's the entire point.",
    },
    {
      title: "Per-tenant retrieval.",
      body:
        "Your matter, your playbook, your house style. No shared embeddings. No leakage across clients. SOC 2 Type II from day one.",
    },
    {
      title: "Deployed where you already work.",
      body:
        "Microsoft Word, Google Docs, NetDocuments, iManage, Slack, Teams. Lexora meets the workflow; it doesn't replace it.",
    },
  ],

  // -------- Manifesto (oversized type section) --------
  manifestoEyebrow: "Our position",
  manifesto:
    "The bar deserves software designed for the bar — not retrofitted from consumer AI. Lexora is engineered for the way real legal work happens: paper, precedent, and the partner who has to sign off.",

  // -------- CTA (CTA1 centered oversized) --------
  cta: {
    eyebrow: "Talk to sales",
    heading: "Bring Lexora into your stack.",
    body:
      "Tell us about your matter mix and tooling — we'll show you the workflow, the audit surface, and the deployment plan in 30 minutes.",
    primary: { label: "Contact sales", href: "/contact" },
    secondary: { label: "Email us", href: "mailto:sales@lexora.ai" },
    trustBar: [
      "SOC 2 Type II",
      "ISO 27001",
      "Per-tenant retrieval",
      "Built in New York",
    ],
  },

  // -------- Legal nav (FOOTER mandatory) --------
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],

  // -------- Contact (CT4 split photo + form) --------
  contact: {
    eyebrow: "Get in touch",
    heading: "Talk to the team.",
    body:
      "Tell us about your team's matter mix and the workflows you're trying to upgrade. We'll come back within one business day.",
    address: "200 Park Avenue, 7th Floor, New York, NY 10166",
    email: "sales@lexora.ai",
    phone: "+1 (212) 555-0140",
    hours: "Monday–Friday · 9am–6pm ET",
    image: img("section-contact-hero", ""),
  },

  // -------- Trust line (footer + CTA) --------
  trustBar: ["SOC 2 Type II", "ISO 27001", "Per-tenant retrieval"],

  // -------- About image --------
  aboutImage: img("section-about-hero", ""),
  servicesImage: img("section-services-hero", ""),
  ctaImage: img("section-cta", ""),
} as const;

export type SiteConfig = typeof siteConfig;
