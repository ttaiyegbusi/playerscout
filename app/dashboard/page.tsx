import { Logo } from "@/components/ui/Logo";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <header className="px-8 py-6">
        <Logo />
      </header>
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-semibold text-white">
            Welcome to your dashboard
          </h1>
          <p className="mt-3 text-muted">
            Onboarding complete. This is a placeholder — the real dashboard goes here.
          </p>
          <Link
            href="/onboarding/verify-email"
            className="inline-block mt-6 px-5 h-11 leading-[2.75rem] rounded-[10px] bg-surface border border-border text-sm text-white hover:bg-surface-2"
          >
            ← Restart onboarding
          </Link>
        </div>
      </main>
    </div>
  );
}
