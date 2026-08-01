export const REQUIRED_FIELDS = [
  "goal",
  "currentLevel",
  "dailyHours",
  "learningStyle",
  "motivation",
  "timeline",
] as const;

export type RequiredField = (typeof REQUIRED_FIELDS)[number];