import type { MetadataRoute } from "next";
import { getIndexablePages } from "@/lib/content";
import { siteUrl, updatedAt } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const contentRoutes = getIndexablePages().map((page) => ({
    url: `${siteUrl}${page.path}`,
    lastModified: updatedAt,
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : page.pageType.includes("Navigation") || page.pageType.includes("hub") ? 0.8 : 0.7,
  }));
  const trustRoutes = ["/about/", "/contact/", "/privacy/", "/terms/"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: updatedAt,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));
  return [...contentRoutes, ...trustRoutes];
}
