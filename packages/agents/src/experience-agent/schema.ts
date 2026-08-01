import { z } from "zod";

export const ExperienceSchema = z.object({
  experienceLevel: z.enum([
    "beginner",
    "intermediate",
    "advanced",
  ]),

  yearsCoding: z.number(),

  skills: z.array(z.string()),

  projects: z.array(z.string()),

  strengths: z.array(z.string()),

  knowledgeGaps: z.array(z.string()),

  recommendedStartingPoint: z.string(),
});

export type Experience = z.infer<typeof ExperienceSchema>;