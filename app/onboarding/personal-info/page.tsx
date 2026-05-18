"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { ProgressFooter } from "@/components/onboarding/ProgressFooter";
import { StepHeading } from "@/components/onboarding/StepHeading";
import { ProfileImagePicker } from "@/components/onboarding/ProfileImagePicker";
import { useOnboarding } from "@/lib/onboarding-context";
import { COUNTRIES, STATES_BY_COUNTRY } from "@/lib/countries";

export default function PersonalInfoPage() {
  const router = useRouter();
  const { data, update } = useOnboarding();

  const stateOptions = STATES_BY_COUNTRY[data.country] ?? [];
  const hasStates = stateOptions.length > 0;

  const canNext =
    data.firstName.trim().length > 0 &&
    data.lastName.trim().length > 0 &&
    data.country.length > 0 &&
    data.state.trim().length > 0;

  return (
    <div className="flex flex-col flex-1">
      <div className="flex-1 px-6 md:px-8 py-8 flex flex-col items-center">
        <div className="w-full max-w-[640px] flex flex-col items-center">
          <StepHeading
            eyebrow="Player Profile"
            title="Tell us a little bit about Yourself as a Player"
            subtitle="we will like to know more about you as a player"
          />

          <div className="mt-8 w-full flex flex-col gap-5">
            <ProfileImagePicker
              value={data.profileImage}
              onChange={(v) => update({ profileImage: v })}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="First Name">
                <Input
                  placeholder="John"
                  value={data.firstName}
                  onChange={(e) => update({ firstName: e.target.value })}
                />
              </Field>
              <Field label="Last Name">
                <Input
                  placeholder="Doe"
                  value={data.lastName}
                  onChange={(e) => update({ lastName: e.target.value })}
                />
              </Field>
            </div>

            <Field label="Description">
              <Textarea
                placeholder="Type here"
                value={data.description}
                onChange={(e) => update({ description: e.target.value })}
              />
            </Field>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Country">
                <Select
                  placeholder="Select Country"
                  options={COUNTRIES}
                  value={data.country}
                  onChange={(e) =>
                    update({ country: e.target.value, state: "" })
                  }
                />
              </Field>
              <Field label="State">
                {hasStates ? (
                  <Select
                    placeholder="Select State"
                    options={stateOptions}
                    value={data.state}
                    onChange={(e) => update({ state: e.target.value })}
                  />
                ) : (
                  <Input
                    placeholder="Enter State / Region"
                    value={data.state}
                    onChange={(e) => update({ state: e.target.value })}
                  />
                )}
              </Field>
            </div>

            <Field label="Address">
              <Input
                placeholder="Enter Address"
                value={data.address}
                onChange={(e) => update({ address: e.target.value })}
              />
            </Field>
          </div>
        </div>
      </div>

      <ProgressFooter
        current={3}
        total={4}
        rightActions={
          <>
            <Button variant="secondary" onClick={() => router.push("/onboarding/account-type")}>
              Back
            </Button>
            <Button
              onClick={() => router.push("/onboarding/player-profile")}
              disabled={!canNext}
            >
              Next
            </Button>
          </>
        }
      />
    </div>
  );
}
