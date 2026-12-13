import type { MetadataRoute } from "next"
import { PROJECTS } from "@/lib/projects"
import { PROFILE } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: PROFILE.siteUrl, changeFrequency: "monthly", priority: 1 },
    ...PROJECTS.map((p) => ({
      url: `${PROFILE.siteUrl}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
