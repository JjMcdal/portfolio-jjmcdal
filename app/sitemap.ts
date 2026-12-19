import type { MetadataRoute } from "next";
import { PROJECTS, SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  // Fixed date on purpose: new Date() can break prerendering when cacheComponents is on
  const lastModified = "2026-12-19";
  return [
    { url: SITE, lastModified, priority: 1 },
    { url: `${SITE}/journey`, lastModified, priority: 0.6 },
    ...PROJECTS.map((project) => ({
      url: `${SITE}/projects/${project.id}`,
      lastModified,
      priority: 0.5,
    })),
  ];
}