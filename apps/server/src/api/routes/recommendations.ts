import { Router } from "express";

import { authMiddleware } from "../../middleware/auth";

import {
  generateRecommendations,
} from "../controllers/recommendation-controller";

export const recommendationsRouter =
  Router();

recommendationsRouter.post(
  "/generate",
  authMiddleware,
  generateRecommendations,
);