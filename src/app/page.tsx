import { AnalyzerApp } from "@/components/AnalyzerApp";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <JsonLd />
      <SiteHeader />
      <main id="main-content">
        <AnalyzerApp />
      </main>
      <SiteFooter />
    </div>
  );
}
