import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aether-concept.example";
  return [
    { url: `${baseUrl}/`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${baseUrl}/research`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/compute`, changeFrequency: "monthly", priority: 0.85 },
  ];
}
