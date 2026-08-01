import { QUESTION_REGISTRY } from "../identity-agent/question-registry";
import { QuestionDefinition } from "../identity-agent/question-types";

export interface QuestionQueue {
  domain: string;

  questions: QuestionDefinition[];

  currentIndex: number;

  remaining: number;
}

export function createQuestionQueue(
  domain: string,
  fields: string[],
): QuestionQueue {
  const questions = fields
    .map((field) => QUESTION_REGISTRY[field])
    .filter(
      (question): question is QuestionDefinition => question !== undefined,
    );

  return {
    domain,

    questions,

    currentIndex: 0,

    remaining: questions.length,
  };
}
