import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";

const site = "https://vagarthayoga.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site, changeFrequency: "monthly", priority: 1 },
    ...["/meditation", "/breathing", "/reading"].map((path) => ({
      url: site + path,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...articles.map((article) => ({
      url: `${site}/reading/${article.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: `${site}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
