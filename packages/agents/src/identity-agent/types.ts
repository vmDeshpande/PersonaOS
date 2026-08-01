import { QuestionDefinition } from "./question-types";

export interface IdentityAgentResult {
  identity: IdentityProfile;

  completed: boolean;

  questions: QuestionDefinition[];
}
export interface IdentityProfile {
  goal?: string;

  currentLevel?: string;

  skills?: string[];

  dailyHours?: number;

  learningStyle?: string[];

  motivation?: string;

  timeline?: string;

  interests?: string[];

  strengths?: string[];

  weaknesses?: string[];

  preferredResources?: string[];

  distractions?: string[];

  summary?: string;

  programmingLanguages?: string[];

  mathLevel?: string;

  preferredAIField?: string;

  portfolioProjects?: string;

  graduation?: string;

  optionalSubject?: string;

  attempts?: number;

  newspaper?: string;

  currentAffairs?: string;
}

export interface IdentityAgentInput {
  previousIdentity?: IdentityProfile;

  userMessage: string;
}