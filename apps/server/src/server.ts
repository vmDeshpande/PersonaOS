import cors from "cors";
import express from "express";
import pinoHttp from "pino-http";
import { apiRouter } from "./api/routes";
import { env } from "./config/env";
import { errorHandler } from "./middleware/error-handler";
import { logger } from "./utils/logger";

export function createServer() {
  const app = express();

  app.use(cors({ origin: env.WEB_URL, credentials: true }));
  app.use(express.json());
  app.use(pinoHttp({ logger }));
  app.use("/api", apiRouter);
  app.use(errorHandler);

  return app;
}
