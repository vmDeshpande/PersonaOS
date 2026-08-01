import type { ReactNode } from "react";

export interface IdentitySummary {
  goal?: string;
  currentLevel?: string;
  programmingLanguages?: string;
  mathLevel?: string;
  preferredAIField?: string;
  timeline?: string;
  dailyHours?: string;
  motivation?: string;
}

export interface RoadmapStepData {
  id?: number | string;
  title?: string;
  description?: string;
  estimatedHours?: number | string;
}

export interface RoadmapPhaseData {
  id?: number | string;
  title?: string;
  objective?: string;
  duration?: string;
  steps?: RoadmapStepData[];
}

export interface RoadmapData {
  title?: string;
  summary?: string;
  estimatedDuration?: string;
  phases?: RoadmapPhaseData[];
}

export interface ResourceData {
  title?: string;
  provider?: string;
  type?: string;
  difficulty?: string;
  estimatedTime?: string;
  reason?: string;
  url?: string;
  youtubeId?: string;
}

export interface ResourceStepData {
  stepId?: number | string;
  stepTitle?: string;
  resources?: ResourceData[];
}

export interface ResourcesData {
  steps?: ResourceStepData[];
}

export interface ReflectionData {
  summary?: string;
  mood?: "motivated" | "neutral" | "frustrated";
  progress?: "low" | "moderate" | "high";
  confidence?: number;
  strengths?: string[];
  weakAreas?: string[];
  recommendations?: string[];
  nextFocus?: string;
}

export interface DashboardHeaderProps {
  userName?: string;
  goal?: string;
  level?: string;
  onLogout?: () => void;
}

export interface ProgressOverviewProps {
  completion: number;
  currentPhase?: string;
  completedSteps: number;
  totalSteps: number;
  estimatedDuration?: string;
  streak?: number;
}

export interface IdentityCardProps {
  identity?: IdentitySummary | null;
}

export interface RoadmapCardProps {
  roadmap?: RoadmapData | null;
  resources?: ResourcesData | null;
  onOpenResource?: (resource: ResourceData) => void;
}

export interface RoadmapPhaseProps {
  phase: RoadmapPhaseData;
  index: number;
  resources?: ResourcesData | null;
  isDefaultOpen?: boolean;
  onOpenResource?: (resource: ResourceData) => void;
}

export interface RoadmapStepProps {
  step: RoadmapStepData;
  curated?: ResourceStepData;
  onOpenResource?: (resource: ResourceData) => void;
}

export interface ReflectionCardProps {
  reflection?: ReflectionData | null;
  draft: string;
  onDraftChange: (value: string) => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
}

export interface ReflectionSummaryProps {
  reflection: ReflectionData;
}

export interface ResourcesCardProps {
  resources?: ResourcesData | null;
  onOpenResource?: (resource: ResourceData) => void;
}

export interface ResourceItemProps {
  resource: ResourceData;
  onOpenResource?: (resource: ResourceData) => void;
}

export interface ResourceEmbedProps {
  resource: ResourceData;
}

export interface StatsCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  accent?: string;
}

export interface LoadingStateProps {
  title: string;
  description?: string;
}

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}
