import { z } from "zod";

export const AnalyzeIdentitySchema = z.object({
  prompt: z
    .string()
    .min(10)
    .max(3000),
});