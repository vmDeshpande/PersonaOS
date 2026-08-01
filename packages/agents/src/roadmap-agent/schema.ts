import { z } from "zod";

export const RoadmapSchema = z.object({
  title: z.string(),

  summary: z.string(),

  estimatedDuration: z.string(),

  phases: z.array(
    z.object({
      id: z.number(),

      title: z.string(),

      objective: z.string(),

      duration: z.string(),

      completed: z.boolean(),

      steps: z.array(
        z.object({
          id: z.number(),

          title: z.string(),

          description: z.string(),

          estimatedHours: z.number(),

          completed: z.boolean(),
        }),
      ),
    }),
  ),
});

export type RoadmapType =
  z.infer<typeof RoadmapSchema>;