import { QuestionQueue } from "./question-queue";

export function findNextQuestion(
  identity: Record<string, any>,

  queue: QuestionQueue,
) {
  for (let i = 0; i < queue.questions.length; i++) {
    const question = queue.questions[i];

    if (!question) {
      continue;
    }

    const value = identity[question.field];

    const empty =
      value === null ||
      value === undefined ||
      value === "" ||
      (Array.isArray(value) && value.length === 0);

    if (empty) {
      return {
        question,

        index: i,

        remaining: queue.questions.length - i,
      };
    }
  }

  return null;
}
