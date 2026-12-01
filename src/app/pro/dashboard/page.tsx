import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

async function addWebsite(formData: FormData) {
  "use server";
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/pro/login");

  const rawUrl = String(formData.get("url") ?? "").trim();
  const label = String(formData.get("label") ?? "").trim();
  const candidate = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    redirect("/pro/dashboard?error=invalid-url");
  }

  if (
    !["http:", "https:"].includes(parsed.protocol) ||
    !parsed.hostname ||
    parsed.username ||
    parsed.password ||
    parsed.hostname.toLowerCase() === "localhost"
  ) {
    redirect("/pro/dashboard?error=invalid-url");
  }

  const normalizedHost = parsed.hostname.toLowerCase();
  const { error } = await supabase.from("websites").insert({
    user_id: user.id,
    url: parsed.origin,
    normalized_host: normalizedHost,
    label: label || null,
  });

  if (error) {
    redirect(error.code === "23505"
      ? "/pro/dashboard?error=duplicate"
      : "/pro/dashboard?error=save-failed");
  }

  revalidatePath("/pro/dashboard");
  redirect("/pro/dashboard?added=1");
}

async function signOut() {
  "use server";
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/pro/login");
}

type DashboardPageProps = {
  searchParams: Promise<{ error?: string; added?: string }>;
};

export default async function ProDashboardPage({ searchParams }: DashboardPageProps) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) redirect("/pro/login");

  const [{ data: profile }, { data: websites }] = await Promise.all([
    supabase.from("profiles").select("full_name, company_name").eq("id", user.id).maybeSingle(),
    supabase.from("websites").select("id, url, normalized_host, label, created_at")
      .eq("user_id", user.id).order("created_at", { ascending: false }),
  ]);

  const params = await searchParams;
  const messages: Record<string, string> = {
    "invalid-url": "Enter a valid website address beginning with a domain name.",
    duplicate: "This website is already in your account.",
    "save-failed": "We could not save that website. Please try again.",
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/pro/dashboard" className="text-lg font-extrabold tracking-tight text-[#0B1A3A]">
            LIGHTSPEED <span className="text-[#C0392B]">ANALYZER PRO</span>
          </Link>
          <form action={signOut}>
            <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              Sign out
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C0392B]">Customer workspace</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Welcome{profile?.full_name ? `, ${profile.full_name}` : ""}
          </h1>
          <p className="mt-2 text-slate-600">Manage your websites and keep your audit history together.</p>
        </div>

        {params.added === "1" && (
          <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            Website added to your account.
          </p>
        )}
        {params.error && (
          <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {messages[params.error] ?? "Something went wrong. Please try again."}
          </p>
        )}

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-950">Your websites</h2>
                <p className="mt-1 text-sm text-slate-500">{websites?.length ?? 0} saved website(s)</p>
              </div>
            </div>

            {websites && websites.length > 0 ? (
              <ul className="divide-y divide-slate-100">
                {websites.map((website) => (
                  <li key={website.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                    <div>
                      <p className="font-semibold text-slate-900">{website.label || website.normalized_host}</p>
                      <p className="mt-1 text-sm text-slate-500">{website.url}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Saved</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 px-5 py-10 text-center">
                <p className="font-semibold text-slate-800">No websites saved yet</p>
                <p className="mt-1 text-sm text-slate-500">Add your first website to start building your audit workspace.</p>
              </div>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-950">Add a website</h2>
            <p className="mt-1 text-sm leading-5 text-slate-500">Save a domain to your private Analyzer Pro workspace.</p>
            <form action={addWebsite} className="mt-5 space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Website address
                <input
                  name="url"
                  type="text"
                  required
                  placeholder="example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-3 outline-none focus:border-[#C0392B] focus:ring-2 focus:ring-[#C0392B]/10"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Label <span className="font-normal text-slate-400">(optional)</span>
                <input
                  name="label"
                  type="text"
                  maxLength={80}
                  placeholder="My business website"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-3 outline-none focus:border-[#C0392B] focus:ring-2 focus:ring-[#C0392B]/10"
                />
              </label>
              <button type="submit" className="w-full rounded-xl bg-[#0B1A3A] px-4 py-3 font-semibold text-white transition hover:bg-[#172d59]">
                Save website
              </button>
            </form>
          </aside>
        </section>

        <p className="mt-8 text-xs text-slate-500">
          Analyzer Pro account foundation. Website audits, monitoring schedules and subscription features will be connected in the next build stage.
        </p>
      </div>
    </main>
  );
}
