import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  // Fixed date on purpose: new Date() can break prerendering when cacheComponents is on
  const lastModified = "2026-12-06";
  return [
    { url: SITE, lastModified, priority: 1 },
    { url: `${SITE}/journey`, lastModified, priority: 0.6 },
  ];
}