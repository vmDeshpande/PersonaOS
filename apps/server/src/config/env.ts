import "dotenv/config";
import { serverEnvSchema } from "@personaos/config/env";

export const env = serverEnvSchema.parse(process.env);
