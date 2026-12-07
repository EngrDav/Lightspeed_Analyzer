import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://lightspeed-analyzer.vercel.app",
      lastModified: new Date(),
    },
  ];
}