export interface ReflectionInput {
  identity: Record<string, any>;

  roadmap: Record<string, any>;

  completedSteps: any[];

  reflection: string;
}

export interface ReflectionResult {
  summary: string;

  mood:
    | "motivated"
    | "neutral"
    | "frustrated";

  progress:
    | "low"
    | "moderate"
    | "high";

  confidence: number;

  strengths: string[];

  weakAreas: string[];

  recommendations: string[];

  nextFocus: string;
}