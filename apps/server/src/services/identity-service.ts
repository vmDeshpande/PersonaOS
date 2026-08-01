import {
  IdentityAgentService,
  QuestionPlannerService,
  RoadmapAgentService,
  CuratorAgentService,
  identityAgentPrompt,
} from "@personaos/agents";

import { ChatService } from "@personaos/ai";
import { UserRepository } from "@/repositories/user-repository";

export class IdentityService {
  private readonly users = new UserRepository();

  private readonly chat = new ChatService();

  private readonly identityAgent = new IdentityAgentService();

  private readonly planner = new QuestionPlannerService();

  private readonly roadmap = new RoadmapAgentService();

  private readonly curator = new CuratorAgentService();

  async analyze(
    userId: string,
    message: string,
    previousIdentity: Record<string, any> = {},
  ) {
    // Load previously saved identity
    const user = await this.users.findById(userId);

    previousIdentity = user?.identity ?? {};

    // Determine the current onboarding question.
    // Ignore this on the very first message when the goal
    // has not been identified yet.
    let currentQuestion = null;

    if (previousIdentity.goal) {
      const existingQuestions = await this.planner.generate(
        previousIdentity.goal,
        previousIdentity,
      );

      currentQuestion = existingQuestions[0] ?? null;
    }

    // Ask AI to extract new information
    const aiResponse = await this.chat.complete(
      identityAgentPrompt,
      JSON.stringify({
        previousIdentity,
        currentQuestion,
        latestMessage: message,
      }),
    );

    // Merge previous + newly extracted identity
    const identity = await this.identityAgent.process(
      {
        previousIdentity,
        userMessage: message,
      },
      aiResponse,
    );

    // Persist identity
    await this.users.saveIdentity(userId, identity);

    // Generate remaining questions
    const questions = await this.planner.generate(
      identity.goal ?? "",
      identity,
    );

    console.log("========== IDENTITY ==========");
    console.dir(identity, { depth: null });

    console.log("========== REMAINING QUESTIONS ==========");
    console.log(questions.map((q) => q.field));
    console.log("Count:", questions.length);

    // Generate roadmap once onboarding is complete
    let roadmap = null;

    let curatedResources = null;

    if (questions.length === 0) {
      roadmap = await this.roadmap.generate(identity);

      await this.users.saveRoadmap(userId, roadmap);

      curatedResources = await this.curator.curate(roadmap);

      await this.users.saveResources(userId, curatedResources);
    }

    return {
      identity,

      completed: questions.length === 0,

      nextQuestion: questions[0] ?? null,

      remainingQuestions: questions.length,

      questions,

      roadmap,

      curatedResources,
    };
  }
}
