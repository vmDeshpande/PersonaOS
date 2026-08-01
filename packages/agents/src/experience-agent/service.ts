import { ChatService } from "@personaos/ai";

import { experienceAgentPrompt } from "./prompt";
import { ExperienceSchema } from "./schema";
import { ExperienceInput } from "./types";

export class ExperienceAgentService {
  private readonly chat = new ChatService();

  async analyze(input: ExperienceInput) {
    const response = await this.chat.complete(
      experienceAgentPrompt,
      JSON.stringify(input),
    );

    const parsed = JSON.parse(response);

    // console.log("========== EXPERIENCE RESPONSE ==========");
    // console.dir(parsed, { depth: null });
    // console.log("=========================================");

    return ExperienceSchema.parse(parsed);
  }
}