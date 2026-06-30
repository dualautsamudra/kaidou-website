import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://kaidou.co.id",
      lastModified: new Date("2026-06-24"),
      changeFrequency: "weekly",
      priority: 1,
    },

    {
      url: "https://kaidou.co.id/id",
      lastModified: new Date("2026-06-24"),
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: "https://kaidou.co.id/jp",
      lastModified: new Date("2026-06-24"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}