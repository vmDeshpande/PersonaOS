export interface ExperienceInput {
  identity: Record<string, any>;

  conversation: string[];
}

export interface ExperienceOutput {
  experienceLevel: "beginner" | "intermediate" | "advanced";

  yearsCoding: number;

  skills: string[];

  projects: string[];

  strengths: string[];

  knowledgeGaps: string[];

  recommendedStartingPoint: string;
}