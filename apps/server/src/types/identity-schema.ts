import { z } from "zod";

export const IdentitySchema = z.object({
  futureRole: z.string(),

  currentSkills: z.array(z.string()),

  interests: z.array(z.string()),

  learningStyle: z.array(z.string()),

  availableHoursPerDay: z.number(),

  targetTimeline: z.string().optional(),

  currentLevel: z.enum([
    "beginner",
    "intermediate",
    "advanced",
  ]),

  summary: z.string(),
});

export type ParsedIdentity = z.infer<typeof IdentitySchema>;