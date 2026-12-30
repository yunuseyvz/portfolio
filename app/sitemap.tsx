import type { MetadataRoute } from "next";
import { getProjects } from "../data/projects";
import { DATA } from "../data/resume";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${DATA.url}/`, priority: 1 },
    { url: `${DATA.url}/projects`, priority: 0.8 },
    ...getProjects().map((project) => ({
      url: `${DATA.url}/projects/${project.slug}`,
      priority: 0.6,
    })),
    { url: `${DATA.url}/contact`, priority: 0.5 },
  ];
}
