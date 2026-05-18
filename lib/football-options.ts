export const POSITIONS = [
  { value: "GK", label: "GK — Goalkeeper" },
  { value: "CB", label: "CB — Centre Back" },
  { value: "LB", label: "LB — Left Back" },
  { value: "RB", label: "RB — Right Back" },
  { value: "LWB", label: "LWB — Left Wing Back" },
  { value: "RWB", label: "RWB — Right Wing Back" },
  { value: "CDM", label: "CDM — Defensive Midfielder" },
  { value: "CM", label: "CM — Central Midfielder" },
  { value: "CAM", label: "CAM — Attacking Midfielder" },
  { value: "LM", label: "LM — Left Midfielder" },
  { value: "RM", label: "RM — Right Midfielder" },
  { value: "LW", label: "LW — Left Winger" },
  { value: "RW", label: "RW — Right Winger" },
  { value: "CF", label: "CF — Centre Forward" },
  { value: "ST", label: "ST — Striker" },
];

export const PLAYING_STYLES = [
  "Playmaker",
  "Box-to-Box",
  "Target Man",
  "Poacher",
  "Inverted Winger",
  "Ball-Winner",
  "Sweeper Keeper",
  "Deep-Lying Playmaker",
  "Wing-Back",
  "False 9",
].map((s) => ({ value: s, label: s }));

export const AGE_GROUPS = [
  { value: "U-15", label: "U-15" },
  { value: "U-17", label: "U-17" },
  { value: "U-19", label: "U-19" },
  { value: "U-21", label: "U-21" },
  { value: "Senior", label: "Senior" },
];

export const WEIGHT_RANGES = [
  { value: "<50kg", label: "Under 50kg" },
  { value: "50-55kg", label: "50 - 55kg" },
  { value: "55-60kg", label: "55 - 60kg" },
  { value: "60-65kg", label: "60 - 65kg" },
  { value: "65-70kg", label: "65 - 70kg" },
  { value: "70-75kg", label: "70 - 75kg" },
  { value: "75-80kg", label: "75 - 80kg" },
  { value: "80-85kg", label: "80 - 85kg" },
  { value: "85+kg", label: "85kg and above" },
];

export const PREFERRED_FOOT = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
  { value: "both", label: "Both" },
];
