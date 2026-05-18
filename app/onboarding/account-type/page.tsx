"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { AccountTypeCard } from "@/components/onboarding/AccountTypeCard";
import { ProgressFooter } from "@/components/onboarding/ProgressFooter";
import { useOnboarding, type AccountType } from "@/lib/onboarding-context";

const SHARED_DESC = "what kind of account do you want to create, this will determine the";

const OPTIONS: { type: AccountType; title: string; image: string }[] = [
  { type: "player", title: "Player", image: "/illustrations/player.png" },
  { type: "scout", title: "Scout", image: "/illustrations/scout.png" },
  { type: "club", title: "Club", image: "/illustrations/club.png" },
];

export default function AccountTypePage() {
  const router = useRouter();
  const { data, update } = useOnboarding();

  const canContinue = !!data.accountType;

  const handleNext = () => {
    if (!canContinue) return;
    // For now all account types route into the same generic personal-info step
    router.push("/onboarding/personal-info");
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="flex-1 px-6 md:px-8 py-8 md:py-12 flex flex-col items-center">
        <div className="w-full max-w-[1100px] flex flex-col items-center text-center">
          <h1 className="text-[22px] md:text-[26px] font-semibold text-white">
            Select your Account Type
          </h1>
          <p className="mt-2 text-[14px] text-muted max-w-md">
            {SHARED_DESC}
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
            {OPTIONS.map((opt) => (
              <AccountTypeCard
                key={opt.type}
                title={opt.title}
                image={opt.image}
                description={SHARED_DESC}
                selected={data.accountType === opt.type}
                onSelect={() => update({ accountType: opt.type })}
              />
            ))}
          </div>
        </div>
      </div>

      <ProgressFooter
        current={2}
        total={4}
        rightActions={
          <>
            <Button variant="secondary" onClick={() => router.push("/onboarding/verify-email")}>
              Back
            </Button>
            <Button onClick={handleNext} disabled={!canContinue}>
              Next
            </Button>
          </>
        }
      />
    </div>
  );
}
