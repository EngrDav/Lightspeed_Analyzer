import { FAQS } from "@/lib/faq";

const SITE = "https://www.lightspeedtech.com.ng";
const CANONICAL = `${SITE}/lightspeed-analyzer/`;

/** Structured data that genuinely describes this page and product. */
export function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Lightspeed Technologies",
    alternateName: "Lightspeed Tech",
    url: SITE,
    email: "hello@lightspeedtech.com.ng",
    slogan: "Build · Automate · Secure · Support · Educate",
    areaServed: ["NG", "Africa", "Worldwide"],
  };

  const software = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Lightspeed Analyzer",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "SEO Audit & Website Analysis",
    operatingSystem: "Web",
    url: CANONICAL,
    description:
      "Website SEO, performance, security and technical health analyzer from Lightspeed Technologies.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free initial website analysis",
    },
    provider: { "@type": "Organization", name: "Lightspeed Technologies", url: SITE },
    featureList: [
      "Mobile and desktop Lighthouse performance audit",
      "On-page SEO checks",
      "HTTPS, TLS and security-header analysis",
      "Core Web Vitals",
      "AI-search (GEO) readiness",
      "Branded PDF report",
    ],
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Lightspeed Analyzer", item: CANONICAL },
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify keeps the embedded text safe for a script context.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(software) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
    </>
  );
}
