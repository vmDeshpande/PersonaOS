import { Router } from "express";

import { authMiddleware } from "../../middleware/auth";

import { analyzeReflection } from "../controllers/reflection-controller";

export const reflectionsRouter = Router();

reflectionsRouter.use(authMiddleware);

reflectionsRouter.post(
  "/analyze",
  analyzeReflection,
);