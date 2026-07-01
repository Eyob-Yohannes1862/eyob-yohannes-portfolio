import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/services", "/about", "/insights", "/resume", "/contact"];
  return [
    ...staticRoutes.map((route) => ({ url: `${siteConfig.baseUrl}${route}`, lastModified: new Date() })),
    ...projects.map((project) => ({ url: `${siteConfig.baseUrl}/projects/${project.slug}`, lastModified: new Date() }))
  ];
}
