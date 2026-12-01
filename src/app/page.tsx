import { AnalyzerApp } from "@/components/AnalyzerApp";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <JsonLd />
      <AnalyzerApp />
    </div>
  );
}
