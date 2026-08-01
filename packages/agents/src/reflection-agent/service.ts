import { ChatService } from "@personaos/ai";

import { reflectionAgentPrompt } from "./prompt";

import { ReflectionSchema } from "./schema";

import { ReflectionInput } from "./types";

export class ReflectionAgentService {
  private readonly chat = new ChatService();

  async analyze(input: ReflectionInput) {
    const response = await this.chat.complete(
      reflectionAgentPrompt,
      JSON.stringify(input)
    );

    return ReflectionSchema.parse(
      JSON.parse(response)
    );
  }
}