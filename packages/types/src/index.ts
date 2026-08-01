export type EntityId = string;

export type ApiResponse<TData = unknown> = {
  success: boolean;
  message?: string;
  data?: TData;
};

export type GrowthDomain = "identity" | "goals" | "habits" | "skills" | "memory" | "reflection";

export type RecommendationKind = "knowledge" | "media" | "experience" | "project";
