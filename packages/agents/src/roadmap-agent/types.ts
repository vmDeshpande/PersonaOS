export interface RoadmapInput {
  identity: Record<string, any>;

  experience: Record<string, any> | null;
}
export interface RoadmapStep {
  id: number;

  title: string;

  description: string;

  estimatedHours: number;

  completed: boolean;
}

export interface RoadmapPhase {
  id: number;

  title: string;

  objective: string;

  duration: string;

  completed: boolean;

  steps: RoadmapStep[];
}

export interface Roadmap {
  title: string;

  summary: string;

  estimatedDuration: string;

  phases: RoadmapPhase[];
}
