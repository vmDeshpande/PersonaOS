export interface ParsedIdentity {
  futureRole: string;
  currentSkills: string[];
  interests: string[];
  learningStyle: string[];
  availableHoursPerDay: number;
  targetTimeline?: string;
  currentLevel: "beginner" | "intermediate" | "advanced";
  summary: string;
}

export interface IdentityAnalysisResult {
  success: boolean;
  identity: ParsedIdentity;
}