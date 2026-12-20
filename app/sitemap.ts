import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { publishedPosts } from "@/lib/posts";
import { liveSeries } from "@/lib/series";

// Regenerates hourly so scheduled posts join the sitemap on their publish date.
export const revalidate = 3600;
import { industries } from "@/lib/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    ...industries.map((i) => ({
      url: `${site.url}/industries/${i.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${site.url}/skills-library`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${site.url}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/resources`, changeFrequency: "weekly", priority: 0.7 },
    {
      url: `${site.url}/lead-leakage-calculator`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${site.url}/contact`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/book`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const seriesRoutes: MetadataRoute.Sitemap = liveSeries().map((s) => ({
    url: `${site.url}/resources/series/${s.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const postRoutes: MetadataRoute.Sitemap = publishedPosts().map((p) => ({
    url: `${site.url}/resources/${p.slug}`,
    lastModified: new Date(`${p.dateUpdated}T00:00:00`),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...seriesRoutes, ...postRoutes];
}
