import { AuthForm } from "@/components/pro/auth-form";

export default function ProLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <AuthForm mode="login" />
    </main>
  );
}
