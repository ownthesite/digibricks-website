import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";
import { getSiteUrl } from "@/lib/metadata";

const STATIC_ROUTES = [
  "",
  "/work",
  "/services",
  "/about",
  "/academy",
  "/contact",
  "/careers",
  "/privacy-policy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date("2026-12-09T00:00:00Z");

  const mainEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" || route === "/work" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/work" ? 0.9 : 0.8,
  }));

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: project.featured ? 0.85 : 0.7,
  }));

  return [...mainEntries, ...projectEntries];
}
