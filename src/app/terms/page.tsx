export const metadata = {
  title: "Terms of Use | Lightspeed Analyzer",
  description: "Terms of use for Lightspeed Analyzer.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-800">
      <h1 className="mb-6 text-4xl font-bold text-slate-950">Terms of Use</h1>
      <p className="mb-6">Lightspeed Analyzer provides automated website checks for informational purposes. Results can vary by device, network, browser and the website being analyzed.</p>
      <h2 className="mb-2 mt-8 text-2xl font-semibold text-slate-950">Acceptable use</h2>
      <p className="mb-6">Use the service only for websites you own or are authorized to test. Do not abuse the service, bypass rate limits or submit unlawful content.</p>
      <h2 className="mb-2 mt-8 text-2xl font-semibold text-slate-950">Reports</h2>
      <p className="mb-6">Reports are provided without warranties. Review findings before making business, security or technical decisions.</p>
      <h2 className="mb-2 mt-8 text-2xl font-semibold text-slate-950">Contact</h2>
      <p>For questions about these terms, visit the main Lightspeed Technologies website.</p>
      <a className="mt-8 inline-block font-semibold text-slate-900 underline" href="https://lightspeedtechng.com">Return to Lightspeed Technologies</a>
    </main>
  );
}
