export interface RecommendationInput {
  identity: Record<string, any>;

  experience: Record<string, any> | null;

  roadmap: Record<string, any>;

  reflection: Record<string, any>;

  curatedResources: Record<string, any> | null;
}

export interface RecommendationOutput {
  todayFocus: string;

  priority: "low" | "medium" | "high";

  estimatedTime: number;

  reason: string;

  nextMilestone: string;

  motivation: string;

  recommendedResources: string[];
}