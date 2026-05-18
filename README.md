# PlayScout — Onboarding

A Next.js 14 implementation of the PlayScout onboarding flow. Dark-mode, 4-step
wizard with shared form state, validation, and a placeholder dashboard.

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000> — you'll be redirected to `/onboarding/verify-email`.

## Drop your illustrations here

The flow references these images. Place your assets at the following paths:

```
public/illustrations/
  player.png          → Player card (step 2)
  scout.png           → Scout card (step 2)
  club.png            → Club card (step 2)
  player-badge.png    → Small running-player badge above each step title
  verify-bg.jpg       → Football boots / ball background on step 1
```

Filenames must match. PNGs with transparent backgrounds work best for the cards.

## Project structure

```
app/
  layout.tsx                       Root layout (font, metadata)
  page.tsx                         Redirects to /onboarding/verify-email
  globals.css                      Tailwind base + small overrides
  dashboard/page.tsx               Placeholder dashboard
  onboarding/
    layout.tsx                     Provider + shared header
    verify-email/page.tsx          Step 1 — OTP
    account-type/page.tsx          Step 2 — Player / Scout / Club
    personal-info/page.tsx         Step 3 — Name, country, etc.
    player-profile/page.tsx        Step 4 — Video, age, height, etc.

components/
  ui/                              Generic primitives
    Logo.tsx                       PlayScout wordmark + icon
    Button.tsx                     Primary / Secondary / Ghost
    Input.tsx                      Styled <input>
    Textarea.tsx                   Styled <textarea>
    Select.tsx                     Native select with custom chevron
    Field.tsx                      Label + child wrapper
    OtpInput.tsx                   6-digit code with auto-advance & paste
    FileUpload.tsx                 Click / drag-and-drop zone
    PlayerProfileBadge.tsx         Small thumbnail badge in step headings

  onboarding/
    OnboardingHeader.tsx           Logo top-left
    ProgressFooter.tsx             Sticky bottom bar + green progress line
    StepHeading.tsx                Badge + title + subtitle
    AccountTypeCard.tsx            Tappable card for step 2
    ProfileImagePicker.tsx         Round avatar + "Add Profile Image"

lib/
  onboarding-context.tsx           Shared form state across steps
  countries.ts                     ISO-3166 list + Nigeria states
  football-options.ts              Positions, styles, ages, weights, foot
  steps.ts                         Step metadata (for future use)
  cn.ts                            clsx wrapper
```

## How state flows

1. `app/onboarding/layout.tsx` mounts `OnboardingProvider`.
2. Each step reads/writes via `useOnboarding()` — no prop-drilling.
3. On the final step, the full payload is `console.log`ed before routing
   to `/dashboard`. Hook into a real API here.

## What's mocked / TODO

- **Verification code** — any 6 digits passes. Wire to a real send/verify endpoint.
- **Resend code** — fake 1.5s spinner.
- **State data** — only Nigeria is populated. Other countries fall back to a
  text input. Add more in `lib/countries.ts → STATES_BY_COUNTRY`.
- **Dashboard** — placeholder page.

## Validation

Currently uses lightweight inline checks (e.g. "first name + last name + country
+ state required to advance"). Zod + RHF are installed and ready if you want
stricter schemas per step.

## Design tokens

Sampled directly from the screenshots. See `tailwind.config.ts`:

| Token            | Hex       | Use                            |
| ---------------- | --------- | ------------------------------ |
| `bg`             | `#0A0A0A` | Page background                |
| `surface`        | `#161616` | Inputs, cards                  |
| `surface-2`      | `#1C1C1C` | Hover states                   |
| `border`         | `#2A2A2A` | Default borders                |
| `muted`          | `#8A8A8A` | Labels, secondary text         |
| `brand`          | `#0E7A5F` | Primary CTA, progress fill     |
| `brand-ring`     | `#1F9B7A` | Focus rings, selection borders |

If colors don't quite match your design tokens, tweak the values in
`tailwind.config.ts` — every component reads from these.
# playerscout
