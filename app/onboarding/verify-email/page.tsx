"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OtpInput } from "@/components/ui/OtpInput";
import { useOnboarding } from "@/lib/onboarding-context";

export default function VerifyEmailPage() {
  const router = useRouter();
  const { data } = useOnboarding();
  const [code, setCode] = useState("");
  const [resending, setResending] = useState(false);

  const isValid = code.length === 6;

  const handleContinue = () => {
    if (!isValid) return;
    router.push("/onboarding/account-type");
  };

  const handleResend = () => {
    setResending(true);
    setTimeout(() => setResending(false), 1500);
  };

  return (
    <div className="relative flex-1 flex items-center justify-center px-4">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('/illustrations/verify-bg.jpg')",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-bg/60" aria-hidden />

      {/* Card */}
      <div className="relative z-10 w-full max-w-[420px] rounded-[14px] bg-surface/95 backdrop-blur-sm border border-border p-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-white"
        >
          <ChevronLeft size={16} />
          <span>GO BACK</span>
        </Link>

        <h1 className="mt-3 text-[22px] font-semibold text-white">
          Verify your Email Address
        </h1>
        <p className="mt-2 text-[14px] text-muted leading-relaxed">
          we sent a verification code to
          <br />
          <span className="text-white">{data.email}</span>
        </p>

        <div className="mt-6">
          <OtpInput value={code} onChange={setCode} />
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <Button onClick={handleContinue} disabled={!isValid} className="w-full">
            Continue
          </Button>
          <Button
            variant="secondary"
            onClick={handleResend}
            disabled={resending}
            className="w-full"
          >
            {resending ? "Sending..." : "Resend Code"}
          </Button>
        </div>
      </div>
    </div>
  );
}
