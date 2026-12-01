import type { MetadataRoute } from "next";

// Canonical analyzer page lives on the marketing site; the deployed app is
// indexable and points crawlers there via the canonical tag in layout metadata.
const CANONICAL_ORIGIN = "https://www.lightspeedtech.com.ng";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/preview/", "/report/"],
      disallow: ["/api/"],
    },
    sitemap: `${CANONICAL_ORIGIN}/sitemap.xml`,
  };
}
