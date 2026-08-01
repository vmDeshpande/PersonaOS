import {
  IdentityAgentService,
  QuestionPlannerService,
  RoadmapAgentService,
  CuratorAgentService,
  ExperienceAgentService,
  identityAgentPrompt,
} from "@personaos/agents";

import { ChatService } from "@personaos/ai";
import { UserRepository } from "@/repositories/user-repository";

export class IdentityService {
  private readonly users = new UserRepository();

  private readonly chat = new ChatService();

  private readonly identityAgent = new IdentityAgentService();

  private readonly experienceAgent = new ExperienceAgentService();

  private readonly planner = new QuestionPlannerService();

  private readonly roadmap = new RoadmapAgentService();

  private readonly curator = new CuratorAgentService();

  async analyze(
    userId: string,
    message: string,
    previousIdentity: Record<string, any> = {},
  ) {
    // Load user
    const user = await this.users.findById(userId);

    previousIdentity = user?.identity ?? {};

    const previousExperience = user?.experience ?? null;

    // Determine current onboarding question
    let currentQuestion = null;

    if (previousIdentity.goal) {
      const existingQuestions = await this.planner.generate(
        previousIdentity.goal,
        previousIdentity,
      );

      currentQuestion = existingQuestions[0] ?? null;
    }

    // Ask Identity Agent
    const aiResponse = await this.chat.complete(
      identityAgentPrompt,
      JSON.stringify({
        previousIdentity,
        currentQuestion,
        latestMessage: message,
      }),
    );

    // Merge identity
    const identity = await this.identityAgent.process(
      {
        previousIdentity,
        userMessage: message,
      },
      aiResponse,
    );

    // Save identity
    await this.users.saveIdentity(userId, identity);

    // Generate remaining onboarding questions
    const questions = await this.planner.generate(
      identity.goal ?? "",
      identity,
    );

    // console.log("========== IDENTITY ==========");
    // console.dir(identity, { depth: null });

    // console.log("========== REMAINING QUESTIONS ==========");
    // console.log(questions.map((q) => q.field));
    // console.log("Count:", questions.length);

    let roadmap = null;
    let curatedResources = null;

    // Keep previously saved experience unless onboarding finishes
    let experience = previousExperience;

    if (questions.length === 0) {
      // Analyze user's experience
      experience = await this.experienceAgent.analyze({
        identity,
        conversation: [message],
      });

      await this.users.saveExperience(userId, experience);

      console.log("========== EXPERIENCE ==========");
      console.dir(experience, { depth: null });

      // Generate roadmap using BOTH identity and experience
      roadmap = await this.roadmap.generate({
        identity,
        experience,
      });

      await this.users.saveRoadmap(userId, roadmap);

      // Curate resources
      curatedResources = await this.curator.curate(roadmap);

      await this.users.saveResources(userId, curatedResources);
    }

    return {
      identity,

      experience,

      completed: questions.length === 0,

      nextQuestion: questions[0] ?? null,

      remainingQuestions: questions.length,

      questions,

      roadmap,

      curatedResources,
    };
  }
}