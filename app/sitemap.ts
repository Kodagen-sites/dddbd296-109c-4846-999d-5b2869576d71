import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.seo.siteUrl;
  const now = new Date();

  const staticRoutes = [
    { url: `${base}/`, priority: 1.0 },
    { url: `${base}/services`, priority: 0.9 },
    { url: `${base}/about`, priority: 0.7 },
    { url: `${base}/contact`, priority: 0.8 },
    { url: `${base}/privacy`, priority: 0.3 },
    { url: `${base}/terms`, priority: 0.3 },
  ];

  const services = siteConfig.services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    priority: 0.7,
  }));

  return [...staticRoutes, ...services].map((r) => ({
    url: r.url,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: r.priority,
  }));
}
