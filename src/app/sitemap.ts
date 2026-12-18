import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/content/site-config";
import { SPECIAL_TREATMENTS } from "@/content/treatments";
import { HEALTHCARE_SERVICES } from "@/content/services";
import { BLOG_ARTICLES } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/special-treatments",
    "/services",
    "/blog",
    "/gallery",
    "/contact",
    "/appointment",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const treatmentRoutes = SPECIAL_TREATMENTS.filter((t) => t.hasDetailPage).map(
    (t) => ({
      url: `${base}/special-treatments/${t.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })
  );

  const serviceRoutes = HEALTHCARE_SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = BLOG_ARTICLES.map((b) => ({
    url: `${base}/blog/${b.slug}`,
    lastModified: new Date(b.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...treatmentRoutes,
    ...serviceRoutes,
    ...blogRoutes,
  ];
}
