# PlayScout

A Next.js 14 dark-mode app: 4-step onboarding flow + main app shell with
Dashboard, Explore, and Messages. Pure frontend — mock data only.

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The root redirects to `/home` (the dashboard).

## Routes

| Route                          | What it is                                       |
| ------------------------------ | ------------------------------------------------ |
| `/`                            | Redirects to `/home`                             |
| `/home`                        | Dashboard — banner, stats, metric grid, highlights |
| `/explore`                     | Explore — players / videos / scouts / clubs, right rail |
| `/messages`                    | Messages — conversation list + active chat       |
| `/onboarding/verify-email`     | Step 1 — OTP                                     |
| `/onboarding/account-type`     | Step 2 — Player / Scout / Club                   |
| `/onboarding/personal-info`    | Step 3 — Name, country, etc.                     |
| `/onboarding/player-profile`   | Step 4 — Video, age, height, positions           |

The onboarding flow lives in `app/onboarding/*` with its own minimal layout.
The main app lives in `app/(app)/*` route group with a shared top nav.

## Drop your illustrations here (optional)

For the onboarding flow:

```
public/illustrations/
  player.png          Player card on Account Type step
  scout.png           Scout card
  club.png            Club card
  player-badge.png    Small badge in onboarding step headings
  verify-bg.jpg       Background on email verification step
```

Components fall back gracefully if these are missing.

The main app uses **procedurally-generated gradients** for all covers,
thumbnails, and avatars — no image assets needed. The same person/club/video
always gets the same gradient (hashed from the entity's name/id).

## Project structure

```
app/
  layout.tsx                       Root layout
  page.tsx                         Redirects to /home
  globals.css                      Tailwind + small overrides

  (app)/                           Route group — main authenticated app
    layout.tsx                     Wraps in <TopNav>
    home/page.tsx                  Dashboard
    explore/page.tsx               Explore
    messages/page.tsx              Messages (with fake typing reply)

  onboarding/
    layout.tsx                     OnboardingProvider + minimal header
    verify-email/page.tsx          Step 1 — OTP
    account-type/page.tsx          Step 2 — Player / Scout / Club
    personal-info/page.tsx         Step 3 — Name, country, etc.
    player-profile/page.tsx        Step 4 — Video, age, height, etc.

components/
  ui/                              Generic primitives
    Logo, Button, Input, Textarea, Select, Field
    OtpInput, FileUpload, PlayerProfileBadge
    Avatar             (gradient + initial + online dot)
    SearchInput        (pill search with leading icon)
  onboarding/                      Onboarding-only pieces
    OnboardingHeader, ProgressFooter, StepHeading,
    AccountTypeCard, ProfileImagePicker
  app/                             App shell + page components
    TopNav, PageHeader, PillTabs, SectionHeader, SeeMore,
    DashboardBanner, StatCard, MetricCell,
    ConversationListItem, MessageBubble, TypingIndicator,
    FeaturedList
  cards/                           Reusable content cards
    PlayerCard, ScoutCard, ClubCard, VideoCard, TrendingVideoCard

lib/
  cn.ts                            clsx wrapper
  gradients.ts                     Curated palette + deterministic hash → gradient
  steps.ts                         Onboarding step metadata
  countries.ts                     ISO-3166 list + Nigeria states
  football-options.ts              Positions, styles, ages, weights, foot
  onboarding-context.tsx           Shared form state across onboarding steps
  mock/data.ts                     All mock data for the app pages
```

## What's interactive

- **Top nav** — active tab highlights based on the current route
- **Explore filter pills** — toggle which sections show ("All" / "Videos" /
  "Players" / "Clubs" / "Scouts")
- **Messages**
  - Click a conversation in the left pane → switches active chat
  - Type and hit Send (or Enter) → message appears as a green bubble
  - After ~700ms, the typing indicator appears; ~1.7s later, a canned reply
    arrives from "them" (random pick from `cannedReplies`)
  - "All / Unread" tab filters the conversation list
- **Dashboard** — purely visual; "+ My Highlights" button is wired but no-op
- **Onboarding** — all 4 steps wired, state persists across steps, final
  submit logs payload and routes to `/home`

## What's mocked / TODO

- All data in `lib/mock/data.ts` — replace with API calls
- Auto-reply uses canned strings; swap for a real socket if you wire a backend
- Card click handlers are present but go nowhere yet
- Search inputs don't filter their lists yet (left as placeholder UI)

## Design tokens

Sampled from screenshots, defined in `tailwind.config.ts`:

| Token            | Hex       | Use                            |
| ---------------- | --------- | ------------------------------ |
| `bg`             | `#0A0A0A` | Page background                |
| `surface`        | `#161616` | Cards, inputs                  |
| `surface-2`      | `#1C1C1C` | Hover, raised surfaces         |
| `border`         | `#2A2A2A` | Default borders                |
| `border-strong`  | `#3A3A3A` | Hover borders                  |
| `muted`          | `#8A8A8A` | Labels, secondary text         |
| `muted-2`        | `#6B6B6B` | Tertiary text, placeholders    |
| `brand`          | `#0E7A5F` | Active nav, primary CTA        |
| `brand-ring`     | `#1F9B7A` | Focus rings                    |

## Build status

`npm run build` passes cleanly. 11 routes statically prerendered.
