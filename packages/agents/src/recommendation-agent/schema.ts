import { z } from "zod";

export const RecommendationSchema = z.object({
  todayFocus: z.string(),

  priority: z.enum([
    "low",
    "medium",
    "high",
  ]),

  estimatedTime: z.number(),

  reason: z.string(),

  nextMilestone: z.string(),

  motivation: z.string(),

  recommendedResources: z.array(
    z.string(),
  ),
});

export type Recommendation =
  z.infer<typeof RecommendationSchema>;