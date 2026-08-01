import { z } from "zod";

export const ReflectionSchema = z.object({
  summary: z.string(),

  mood: z.enum([
    "motivated",
    "neutral",
    "frustrated",
  ]),

  progress: z.enum([
    "low",
    "moderate",
    "high",
  ]),

  confidence: z.number().min(0).max(100),

  strengths: z.array(z.string()),

  weakAreas: z.array(z.string()),

  recommendations: z.array(z.string()),

  nextFocus: z.string(),
});