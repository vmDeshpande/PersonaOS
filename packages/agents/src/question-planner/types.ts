export interface QuestionDefinition {
  field: string;

  title: string;

  type:
    | "text"
    | "textarea"
    | "number"
    | "single-choice"
    | "multi-choice";

  required: boolean;

  placeholder?: string;

  options?: string[];

  min?: number;

  max?: number;
}

export interface PlannedQuestion {
  question: QuestionDefinition;

  priority: number;
}