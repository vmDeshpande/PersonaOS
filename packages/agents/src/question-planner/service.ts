import { DOMAIN_KEYWORDS } from "./domains";
import { DOMAIN_QUESTIONS, DomainName } from "./registry";
import { createQuestionQueue } from "./question-queue";
import { findNextQuestion } from "./find-next-question";

import { IdentityProfile } from "../identity-agent";
import { QuestionDefinition } from "../identity-agent/question-types";

export class QuestionPlannerService {
  private getDomain(goal: string): DomainName {
    const value = (goal ?? "").toLowerCase();

    for (const [domain, keywords] of Object.entries(DOMAIN_KEYWORDS)) {
      if (
        keywords.some((keyword) =>
          value.includes(keyword.toLowerCase()),
        )
      ) {
        // Only return domains that actually exist in the registry
        if (domain in DOMAIN_QUESTIONS) {
          return domain as DomainName;
        }
      }
    }

    return "default";
  }

  async generate(
    goal: string,
    identity: IdentityProfile,
  ): Promise<QuestionDefinition[]> {
    const domain = this.getDomain(goal);

    const fields = [
      ...new Set([
        ...DOMAIN_QUESTIONS.default,
        ...(DOMAIN_QUESTIONS[domain] ?? []),
      ]),
    ];

    const queue = createQuestionQueue(domain, fields);

    const next = findNextQuestion(
      identity as Record<string, unknown>,
      queue,
    );

    if (!next) {
      return [];
    }

    return queue.questions.slice(next.index);
  }
}