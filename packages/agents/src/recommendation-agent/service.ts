import { ChatService } from "@personaos/ai";

import { parseJSON } from "@personaos/shared";

import { recommendationAgentPrompt } from "./prompt";
import { RecommendationSchema } from "./schema";
import {
  RecommendationInput,
  RecommendationOutput,
} from "./types";

export class RecommendationAgentService {
  private readonly chat =
    new ChatService();

  async recommend(
    input: RecommendationInput,
  ): Promise<RecommendationOutput> {
    const response =
      await this.chat.complete(
        recommendationAgentPrompt,
        JSON.stringify(input),
      );

    const parsed =
      parseJSON(response);

    console.log(
      "========== RECOMMENDATION ==========",
    );

    console.dir(parsed, {
      depth: null,
    });

    console.log(
      "====================================",
    );

    return RecommendationSchema.parse(
      parsed,
    );
  }
}