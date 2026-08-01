export type QuestionType =
  | "text"
  | "textarea"
  | "number"
  | "single-choice"
  | "multi-choice";

export interface QuestionDefinition {
  field: string;

  title: string;

  description?: string;

  placeholder?: string;

  type: QuestionType;

  required: boolean;

  options?: string[];

  min?: number;

  max?: number;
}