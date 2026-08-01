import { ChatService } from "@personaos/ai";
import { parseJSON } from "@personaos/shared";

import { RoadmapSchema } from "./schema";
import { roadmapAgentPrompt } from "./prompt";
import { Roadmap, RoadmapInput } from "./types";

export class RoadmapAgentService {
  private readonly chat = new ChatService();

  async generate(input: RoadmapInput): Promise<Roadmap> {
    const response = await this.chat.complete(
      roadmapAgentPrompt,
      JSON.stringify(input),
    );

    // console.log("========== ROADMAP RESPONSE ==========");
    // console.log(response);
    // console.log("======================================");

    const parsed = parseJSON(response);

    const roadmap = RoadmapSchema.parse(parsed);

    return roadmap;
  }
}
