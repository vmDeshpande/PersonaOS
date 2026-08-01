import { Response } from "express";

import { AuthRequest } from "../../middleware/auth";

import { RecommendationService } from "../../services/recommendation-service";

const service = new RecommendationService();

export async function generateRecommendations(
  req: AuthRequest,
  res: Response,
) {
  try {
    const recommendations =
      await service.generate(req.user!.id);

    res.json(recommendations);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        "Failed to generate recommendations",
    });
  }
}