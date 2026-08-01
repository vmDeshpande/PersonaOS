import { RoadmapAgentService } from "@personaos/agents";

export class RoadmapService {
  private readonly roadmapAgent =
    new RoadmapAgentService();

  async generate(identity: unknown) {
    return this.roadmapAgent.generate(identity);
  }
}