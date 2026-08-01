import { parseJSON } from "@personaos/shared";

import { mergeIdentity } from "./merge";

import {
  IdentityAgentInput,
  IdentityProfile,
} from "./types";

export class IdentityAgentService {
  async process(
    input: IdentityAgentInput,
    aiResponse: string,
  ): Promise<IdentityProfile> {

    const extracted =
      parseJSON<IdentityProfile>(aiResponse);

    return mergeIdentity(
      input.previousIdentity,
      extracted,
    );
  }
}