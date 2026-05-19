// All mock data for the app pages. Pure frontend; swap with real API later.

export type Country = { code: string; name: string; flag: string };

export const COUNTRY_NG: Country = { code: "NG", name: "Nigeria", flag: "🇳🇬" };
export const COUNTRY_GH: Country = { code: "GH", name: "Ghana", flag: "🇬🇭" };
export const COUNTRY_EG: Country = { code: "EG", name: "Egypt", flag: "🇪🇬" };

export type Player = {
  id: string;
  name: string;
  position: string;
  country: Country;
};

export type Scout = {
  id: string;
  name: string;
  country: Country;
};

export type Club = {
  id: string;
  name: string;
  country: Country;
  /** single capital letter for the avatar in the right rail */
  initial: string;
};

export type VideoItem = {
  id: string;
  title: string;
  duration?: string;
  views: string;
  posted: string;
  /** uploader (for the featured trending video card) */
  uploader?: { name: string; position: string; country: Country };
};

// -------- Explore -----------------------------------------------------------

export const explorePlayers: Player[] = [
  { id: "p1", name: "Eleanor Pena", position: "Striker", country: COUNTRY_EG },
  { id: "p2", name: "Jade Micheal", position: "Defender", country: COUNTRY_EG },
  { id: "p3", name: "Lena Muller", position: "GoalKeeper", country: COUNTRY_EG },
];

export const exploreScouts: Scout[] = [
  { id: "s1", name: "Eleanor Pena", country: COUNTRY_EG },
  { id: "s2", name: "Eleanor Pena", country: COUNTRY_EG },
  { id: "s3", name: "Eleanor Pena", country: COUNTRY_EG },
];

export const exploreClubs: Club[] = [
  { id: "c1", name: "Moontime Wolves", country: COUNTRY_GH, initial: "M" },
  { id: "c2", name: "Moontime Wolves", country: COUNTRY_GH, initial: "M" },
  { id: "c3", name: "Moontime Wolves", country: COUNTRY_GH, initial: "M" },
];

export const trendingVideo: VideoItem = {
  id: "v1",
  title: "Ikorodu City FC vs Kano Pillars\nFulltime Score - 3:1",
  duration: "1:30 min",
  views: "234k Views",
  posted: "Posted Yesterday 2:23PM",
  uploader: {
    name: "John Arowoka",
    position: "Left Winger",
    country: COUNTRY_EG,
  },
};

export const featuredPlayers: (Player & { description?: string })[] = [
  { id: "fp1", name: "Eleanor Pena", position: "Left Winger", country: COUNTRY_EG },
  { id: "fp2", name: "Albert Flores", position: "Striker", country: COUNTRY_GH },
  { id: "fp3", name: "Theresa Webb", position: "Mid-Fielder", country: COUNTRY_NG },
];

export const featuredScouts: Scout[] = [
  { id: "fs1", name: "Annette Black", country: COUNTRY_NG },
  { id: "fs2", name: "Guy Hawkins", country: COUNTRY_GH },
  { id: "fs3", name: "Darlene Robertson", country: COUNTRY_EG },
];

export const featuredClubs: Club[] = [
  { id: "fc1", name: "Kano Pillars", country: COUNTRY_NG, initial: "K" },
  { id: "fc2", name: "Moontime Wolves", country: COUNTRY_GH, initial: "M" },
  { id: "fc3", name: "Raging Bulls", country: COUNTRY_EG, initial: "R" },
];

// -------- Dashboard --------------------------------------------------------

export type DashboardPlayer = {
  name: string;
  location: string;
  time: string;
  position: string;
  foot: string;
  club: string;
  verified: boolean;
  stats: { label: string; value: string }[];
};

export const dashboardPlayer: DashboardPlayer = {
  name: "John Arowoka",
  location: "Lagos, Nigeria",
  time: "6:45pm",
  position: "Left Winger",
  foot: "Right Footer",
  club: "Ikorodu FC",
  verified: true,
  stats: [
    { label: "Current League", value: "Nigeria Premier Foo…" },
    { label: "Club", value: "Ikorodu City FC" },
    { label: "Goals this Season", value: "34" },
    { label: "Assists", value: "0" },
    { label: "Postion", value: "Left Winger" },
    { label: "Preferred Foot", value: "Right" },
    { label: "Goals", value: "34" },
    { label: "Assists", value: "0" },
  ],
};

export const dashboardStats = [
  { label: "Total Profile Views", value: "12.3k Views", icon: "eye" as const },
  { label: "Highlights", value: "6,045 Videos", icon: "play" as const },
  { label: "Inbox", value: "23 Messages", icon: "message" as const },
];

export const myHighlights: VideoItem[] = Array.from({ length: 8 }).map((_, i) => ({
  id: `h${i + 1}`,
  title: "Ikorodu FC vs Kano Pillars",
  duration: i === 1 ? "1:30 min" : undefined,
  views: "234k",
  posted: "2 Years Ago",
}));

// -------- Messages ---------------------------------------------------------

export type Conversation = {
  id: string;
  name: string;
  preview: string;
  unread: number;
  active: boolean;
};

export type ChatMessage = {
  id: string;
  /** 'them' = incoming (dark bubble), 'me' = outgoing (green bubble) */
  from: "them" | "me";
  text: string;
  time: string;
};

export const conversations: Conversation[] = [
  {
    id: "conv1",
    name: "Eleanor Pena",
    preview: "Can we have a meet soon to discus…",
    unread: 3,
    active: true,
  },
  {
    id: "conv2",
    name: "Eleanor Pena",
    preview: "Can we have a meet soon to discus…",
    unread: 3,
    active: false,
  },
  {
    id: "conv3",
    name: "Eleanor Pena",
    preview: "Can we have a meet soon to discus…",
    unread: 3,
    active: false,
  },
  {
    id: "conv4",
    name: "Eleanor Pena",
    preview: "Can we have a meet soon to discus…",
    unread: 3,
    active: false,
  },
  {
    id: "conv5",
    name: "Eleanor Pena",
    preview: "Can we have a meet soon to discus…",
    unread: 3,
    active: false,
  },
];

export const seedMessages: ChatMessage[] = [
  {
    id: "m1",
    from: "them",
    text: "👋 Hi Emmanuel, I came across your profile and was really impressed with your highlights — especially your composure under pressure.",
    time: "2:33PM",
  },
  {
    id: "m2",
    from: "me",
    text: "Thank you, Coach Mark. I appreciate the feedback. I've been working hard on my decision-making and positioning this season.",
    time: "2:33PM",
  },
  {
    id: "m3",
    from: "them",
    text: "It shows. Are you currently signed to a club, or are you open to trials",
    time: "2:33PM",
  },
  {
    id: "m4",
    from: "me",
    text: "I play for Lagos Stars FC right now, but I'm open to trials or new opportunities that can help me grow.",
    time: "2:33PM",
  },
  {
    id: "m5",
    from: "them",
    text: "Great. We're looking for a young midfielder with strong vision and passing range for our U21 squad. Would you be open to a virtual interview or submitting full match footage?",
    time: "2:33PM",
  },
];

// Canned auto-replies for the fake "they're typing…" demo
export const cannedReplies: string[] = [
  "Got it, thanks for sharing.",
  "Sounds good — let's set something up.",
  "I'll loop our head scout in and circle back.",
  "Appreciate the quick reply!",
  "Perfect, talk soon.",
];
