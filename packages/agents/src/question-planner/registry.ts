export type DomainName =
  "default" | "ai_engineer" | "software_engineer" | "ias" | "doctor";

export const DOMAIN_QUESTIONS: Record<DomainName, string[]> = {
  default: ["dailyHours", "learningStyle", "motivation", "timeline"],

  ai_engineer: [
    "currentLevel",

    "mathLevel",

    "programmingLanguages",

    "preferredAIField",

    "portfolioProjects",
  ],

  software_engineer: [
    "currentLevel",

    "programmingLanguages",

    "frameworks",

    "projects",
  ],

  ias: [
    "graduation",

    "optionalSubject",

    "attempts",

    "newspaper",

    "currentAffairs",
  ],

  doctor: ["biologyLevel", "neetScore", "collegeStatus"],
};
