import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const detailSlugs = ["findmystore", "bookwhiz", "inkgenie-ai"];
  const projectRoutes = projects
    .filter((p) => detailSlugs.includes(p.slug))
    .map((p) => ({
      url: `${SITE.url}/projects/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE.url}/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectRoutes,
  ];
}
