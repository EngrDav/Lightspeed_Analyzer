/** FAQ content shared by the visible accordion and the FAQPage JSON-LD. */
export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What is Lightspeed Analyzer?",
    answer:
      "Lightspeed Analyzer is a website analysis tool from Lightspeed Technologies. It evaluates publicly accessible SEO, performance, technical and security-related signals from the URL you submit and returns actionable recommendations. It is not a replacement for Google Search Console or a full security audit.",
  },
  {
    question: "What does Lightspeed Analyzer check?",
    answer:
      "It checks on-page SEO signals (titles, meta descriptions, headings, canonical tags, structured data and indexability), Core Web Vitals from Google PageSpeed/Lighthouse for both mobile and desktop, HTTPS and TLS certificate health, common security headers, crawlability files such as robots.txt and sitemap.xml, and AI-search readiness. Domain authority and backlink figures appear only when a Moz or Ahrefs API key is connected.",
  },
  {
    question: "Is Lightspeed Analyzer free?",
    answer:
      "Yes. You can run an initial analysis and download the branded PDF report without registering or entering payment details. Lightspeed Technologies offers optional professional help to implement the fixes found.",
  },
  {
    question: "Can I analyze any website?",
    answer:
      "You can analyze any publicly accessible website that responds to standard web requests. Sites that block automated crawlers, require login, point to private networks, or time out cannot be scanned.",
  },
  {
    question: "How long does an analysis take?",
    answer:
      "Most audits complete within 10 to 45 seconds because mobile and desktop Lighthouse checks, the live crawl and security probes run in parallel. Slow origins or temporarily busy third-party APIs can take longer, and requests are timed out automatically.",
  },
  {
    question: "Does Lightspeed Analyzer fix website issues automatically?",
    answer:
      "The Analyzer identifies problems and, for some items such as JSON-LD structured data, security headers and robots.txt, generates ready-to-use code snippets you can copy. Applying those changes to your website is still a manual step, which Lightspeed Technologies can implement for you.",
  },
  {
    question: "Can Lightspeed Technologies fix the issues found?",
    answer:
      "Yes. After the report you can book a consultation covering SEO, web performance, security hardening, development, business automation and cloud infrastructure. The consultation highlights the highest-impact fixes for your site.",
  },
  {
    question: "Is Lightspeed Analyzer a replacement for Google Search Console?",
    answer:
      "No. Google Search Console provides Google-specific indexing, search appearance and coverage data that an external audit cannot access. Lightspeed Analyzer complements it with an on-demand technical, performance and security snapshot of any public URL.",
  },
  {
    question: "What limitations does the analyzer have?",
    answer:
      "Results are point-in-time snapshots of publicly available data. Scores from third-party APIs can vary between runs or be temporarily unavailable, in which case affected metrics are clearly labelled as unavailable rather than estimated. JavaScript-rendered content behind interactions, private pages and authenticated areas are not tested, and domain authority requires connected Moz/Ahrefs credentials.",
  },
];
