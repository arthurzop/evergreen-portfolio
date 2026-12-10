import type { MetadataRoute } from "next";
import { projects, writing } from "#site/content";

const BASE_URL = "https://www.arturmedeiros.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/writing", "/visuals"].map((route) => ({
    url: `${BASE_URL}${route}`,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${BASE_URL}/projects/${p.slug}`,
  }));

  const writingRoutes = writing.map((a) => ({
    url: `${BASE_URL}/writing/${a.slug}`,
    lastModified: new Date(a.date),
  }));

  return [...staticRoutes, ...projectRoutes, ...writingRoutes];
}
