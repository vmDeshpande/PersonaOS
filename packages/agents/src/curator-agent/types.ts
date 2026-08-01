export interface CuratedResource {
  title: string;

  type: "course" | "youtube" | "book" | "documentation";

  reason: string;
}

export interface CuratedStep {
  stepId: number;

  stepTitle: string;

  resources: CuratedResource[];
}

export interface CuratorResult {
  steps: CuratedStep[];
}