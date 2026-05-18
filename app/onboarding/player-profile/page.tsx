"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { FileUpload } from "@/components/ui/FileUpload";
import { ProgressFooter } from "@/components/onboarding/ProgressFooter";
import { StepHeading } from "@/components/onboarding/StepHeading";
import { useOnboarding } from "@/lib/onboarding-context";
import {
  AGE_GROUPS,
  WEIGHT_RANGES,
  PREFERRED_FOOT,
  POSITIONS,
  PLAYING_STYLES,
} from "@/lib/football-options";

export default function PlayerProfilePage() {
  const router = useRouter();
  const { data, update } = useOnboarding();

  const handleSubmit = () => {
    // No backend yet — log payload and go to dashboard
    console.log("[Onboarding submit]", data);
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="flex-1 px-6 md:px-8 py-8 flex flex-col items-center">
        <div className="w-full max-w-[640px] flex flex-col items-center">
          <StepHeading
            eyebrow="Player Profile"
            title="Highlight Video"
            subtitle="Upload your best 60–90 seconds. You can always update this later."
          />

          <div className="mt-6 w-full">
            <FileUpload
              accept="video/mp4,video/x-matroska"
              acceptLabel="MKV, MP4"
              maxSizeMb={100}
              fileName={data.highlightVideoName}
              onFile={(f) => update({ highlightVideoName: f?.name ?? null })}
            />
          </div>

          <div className="mt-8 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Age">
              <Select
                placeholder="Select Age"
                options={AGE_GROUPS}
                value={data.age}
                onChange={(e) => update({ age: e.target.value })}
              />
            </Field>
            <Field label="Weight">
              <Select
                placeholder="Select Weight"
                options={WEIGHT_RANGES}
                value={data.weight}
                onChange={(e) => update({ weight: e.target.value })}
              />
            </Field>
            <Field label="Height">
              <Input
                placeholder="Enter Height"
                value={data.height}
                onChange={(e) => update({ height: e.target.value })}
              />
            </Field>
            <Field label="Preferred Foot">
              <Select
                placeholder="Select Foot"
                options={PREFERRED_FOOT}
                value={data.preferredFoot}
                onChange={(e) => update({ preferredFoot: e.target.value })}
              />
            </Field>
            <Field label="Primary Position">
              <Select
                placeholder="Select Postion"
                options={POSITIONS}
                value={data.primaryPosition}
                onChange={(e) => update({ primaryPosition: e.target.value })}
              />
            </Field>
            <Field label="Secondary Position">
              <Select
                placeholder="Select Postion"
                options={POSITIONS.filter(
                  (p) => p.value !== data.primaryPosition
                )}
                value={data.secondaryPosition}
                onChange={(e) => update({ secondaryPosition: e.target.value })}
              />
            </Field>
            <Field label="Playing Style">
              <Select
                placeholder="Select Style"
                options={PLAYING_STYLES}
                value={data.playingStyle}
                onChange={(e) => update({ playingStyle: e.target.value })}
              />
            </Field>
            <Field label="Jersey Number" optional>
              <Input
                placeholder="Enter Number"
                inputMode="numeric"
                value={data.jerseyNumber}
                onChange={(e) =>
                  update({
                    jerseyNumber: e.target.value.replace(/\D/g, "").slice(0, 3),
                  })
                }
              />
            </Field>
          </div>
        </div>
      </div>

      <ProgressFooter
        current={4}
        total={4}
        leftActions={
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="text-[14px] text-muted hover:text-white transition-colors"
          >
            Skip
          </button>
        }
        rightActions={
          <>
            <Button variant="secondary" onClick={() => router.push("/onboarding/personal-info")}>
              Back
            </Button>
            <Button onClick={handleSubmit}>Go to dashboard</Button>
          </>
        }
      />
    </div>
  );
}
