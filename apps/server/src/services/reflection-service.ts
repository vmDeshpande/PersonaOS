import { ReflectionAgentService } from "@personaos/agents";

import { UserRepository } from "../repositories/user-repository";
import { ReflectionRepository } from "../repositories/reflection-repository";

export class ReflectionService {
  private readonly users = new UserRepository();

  private readonly reflections = new ReflectionRepository();

  private readonly agent = new ReflectionAgentService();

  async analyze(
    userId: string,
    reflection: string,
  ) {
    const user = await this.users.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    const analysis = await this.agent.analyze({
      identity: user.identity,

      roadmap: user.roadmap,

      completedSteps: [],

      reflection,
    });

    await this.reflections.saveReflection(
      userId,
      reflection,
      analysis,
    );

    return analysis;
  }
}