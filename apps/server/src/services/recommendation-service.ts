import { RecommendationAgentService } from "@personaos/agents";
import { UserRepository } from "@/repositories/user-repository";

export class RecommendationService {
  private readonly users = new UserRepository();

  private readonly recommendation =
    new RecommendationAgentService();

  async generate(userId: string) {
    const user = await this.users.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    const recommendations =
      await this.recommendation.recommend({
        identity: user.identity,
        experience: user.experience,
        roadmap: user.roadmap,
        reflection: user.reflection,
        curatedResources: user.curatedResources,
      });

    await this.users.saveRecommendations(
      userId,
      recommendations,
    );

    return recommendations;
  }
}