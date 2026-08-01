import { z } from "zod";

export const CuratedResourceSchema = z.object({
  title: z.string(),

  provider: z.string(),

  type: z.enum(["course", "youtube", "book", "documentation", "website"]),

  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),

  estimatedTime: z.string(),
});

export const CuratedStepSchema = z.object({
  stepId: z.number(),

  stepTitle: z.string(),

  resources: z.array(CuratedResourceSchema),
});

export const CuratorSchema = z.object({
  steps: z.array(CuratedStepSchema),
});

export type CuratedResource = z.infer<typeof CuratedResourceSchema>;

export type CuratedStep = z.infer<typeof CuratedStepSchema>;

export type CuratorResult = z.infer<typeof CuratorSchema>;
