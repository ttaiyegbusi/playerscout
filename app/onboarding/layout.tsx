import { OnboardingProvider } from "@/lib/onboarding-context";
import { OnboardingHeader } from "@/components/onboarding/OnboardingHeader";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OnboardingProvider>
      <div className="min-h-screen flex flex-col bg-bg">
        <OnboardingHeader />
        <main className="flex-1 flex flex-col">{children}</main>
      </div>
    </OnboardingProvider>
  );
}
