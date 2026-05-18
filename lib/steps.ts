export const STEPS = [
  { slug: "verify-email", label: "Verify Email" },
  { slug: "account-type", label: "Account Type" },
  { slug: "personal-info", label: "Personal Info" },
  { slug: "player-profile", label: "Player Profile" },
] as const;

export type StepSlug = (typeof STEPS)[number]["slug"];

export function stepIndex(slug: string): number {
  return STEPS.findIndex((s) => s.slug === slug);
}
