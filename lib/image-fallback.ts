/**
 * Image resolution helpers.
 *
 * Step 4 of the skill uploads every generated image to Supabase Storage
 * and persists the CDN URL in content/asset-manifest.json. Components
 * should call resolveImage()/manifestImage() instead of hardcoding paths.
 */

import manifest from "@/content/asset-manifest.json";

type Manifest = { images?: Record<string, string> };

export function manifestImage(slot: string): string {
  return (manifest as Manifest).images?.[slot] ?? "";
}

export function resolveImage(opts: {
  slot?: string;
  fallback?: string;
}): string {
  if (opts.slot) {
    const fromManifest = manifestImage(opts.slot);
    if (fromManifest) return fromManifest;
  }
  return opts.fallback ?? "";
}
