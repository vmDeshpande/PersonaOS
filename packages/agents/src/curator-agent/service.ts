import { ChatService } from "@personaos/ai";
import { parseJSON } from "@personaos/shared";

import { curatorAgentPrompt } from "./prompt";
import { CuratorSchema } from "./schema";
import { CuratorResult } from "./types";

export class CuratorAgentService {
  private readonly chat = new ChatService();

  async curate(roadmap: unknown): Promise<CuratorResult> {
    const response = await this.chat.complete(
      curatorAgentPrompt,
      JSON.stringify(roadmap),
    );

    // console.log("========== CURATOR RESPONSE ==========");
    // console.log(response);
    // console.log("======================================");

    const parsed = parseJSON(response);

    return CuratorSchema.parse(parsed);
  }
}