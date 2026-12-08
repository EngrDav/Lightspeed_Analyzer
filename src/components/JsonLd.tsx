import { FAQS } from "@/lib/faq";

const SITE = "https://analyzer.lightspeedtechng.com";
const MAIN_SITE = "https://lightspeedtechng.com";
const CANONICAL = `${SITE}/`;

export function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Lightspeed Technologies",
    alternateName: "Lightspeed Tech",
    url: MAIN_SITE,
    email: "hello@lightspeedtech.com.ng",
    slogan: "Build · Automate · Secure · Support · Educate",
    areaServed: ["NG", "Africa", "Worldwide"],
    sameAs: ["https://www.facebook.com/lightspeedtech", "https://www.linkedin.com/company/lightspeedtech", "https://x.com/lightspeedtech"],
  };

  const software = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Lightspeed Analyzer",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "SEO Audit & Website Analysis",
    operatingSystem: "Web",
    url: CANONICAL,
    description: "Website SEO, performance, security and technical health analyzer from Lightspeed Technologies.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free initial website analysis" },
    provider: { "@type": "Organization", name: "Lightspeed Technologies", url: MAIN_SITE },
    featureList: ["Mobile and desktop Lighthouse performance audit", "On-page SEO checks", "HTTPS, TLS and security-header analysis", "Core Web Vitals", "AI-search (GEO) readiness", "Branded PDF report"],
  };

  const breadcrumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: MAIN_SITE }, { "@type": "ListItem", position: 2, name: "Lightspeed Analyzer", item: CANONICAL }] };
  const faqPage = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) };

  return <>{[organization, software, breadcrumbs, faqPage].map((data, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />)}</>;
}
