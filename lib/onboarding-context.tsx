"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type AccountType = "player" | "scout" | "club";

export type OnboardingData = {
  // Step 1
  email: string;
  // Step 2
  accountType: AccountType | null;
  // Step 3
  profileImage: string | null;
  firstName: string;
  lastName: string;
  description: string;
  country: string;
  state: string;
  address: string;
  // Step 4 (player)
  highlightVideoName: string | null;
  age: string;
  weight: string;
  height: string;
  preferredFoot: string;
  primaryPosition: string;
  secondaryPosition: string;
  playingStyle: string;
  jerseyNumber: string;
};

const initial: OnboardingData = {
  email: "ai****gbusi@*mail.com",
  accountType: "player",
  profileImage: null,
  firstName: "John",
  lastName: "Doe",
  description: "",
  country: "NG",
  state: "Lagos",
  address: "",
  highlightVideoName: null,
  age: "",
  weight: "65-70kg",
  height: "",
  preferredFoot: "",
  primaryPosition: "",
  secondaryPosition: "",
  playingStyle: "",
  jerseyNumber: "",
};

type Ctx = {
  data: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
};

const OnboardingContext = createContext<Ctx | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<OnboardingData>(initial);
  const update = (patch: Partial<OnboardingData>) =>
    setData((prev) => ({ ...prev, ...patch }));
  return (
    <OnboardingContext.Provider value={{ data, update }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx)
    throw new Error("useOnboarding must be used inside OnboardingProvider");
  return ctx;
}
